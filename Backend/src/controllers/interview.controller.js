const pdfParse = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const prisma = require("../config/prisma")




/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    const { selfDescription, jobDescription } = req.body
    const cleanedSelfDescription = typeof selfDescription === "string" ? selfDescription.trim() : ""
    const cleanedJobDescription = typeof jobDescription === "string" ? jobDescription.trim() : ""

    console.log("generateInterViewReportController called with:", {
        body: req.body,
        cleanedJobDescription,
        cleanedSelfDescription,
        hasFile: !!req.file,
        fileInfo: req.file ? { originalname: req.file.originalname, size: req.file.size } : null
    })

    if (!cleanedJobDescription) {
        return res.status(400).json({
            message: "Please provide a job description."
        })
    }

    if (!req.file && !cleanedSelfDescription) {
        return res.status(400).json({
            message: "Please upload a resume PDF or provide a self description."
        })
    }

    let resumeText = ""

    if (req.file) {
        try {
            let parsedPdf;
            if (typeof pdfParse === "function") {
                parsedPdf = await pdfParse(req.file.buffer)
            } else if (pdfParse && pdfParse.PDFParse) {
                const parser = new pdfParse.PDFParse({ data: req.file.buffer })
                parsedPdf = await parser.getText()
            } else {
                throw new Error("Unsupported pdf-parse module structure")
            }
            resumeText = parsedPdf.text || ""
        } catch (error) {
            console.error("Error parsing PDF resume:", error)
            return res.status(400).json({
                message: "Please upload a valid PDF resume."
            })
        }
    }

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeText,
        selfDescription: cleanedSelfDescription,
        jobDescription: cleanedJobDescription
    })

    const interviewReport = await prisma.interviewReport.create({
        data: {
            userId: req.user.id,
            resume: resumeText || null,
            selfDescription: cleanedSelfDescription || null,
            jobDescription: cleanedJobDescription,
            title: interViewReportByAi.title,
            matchScore: interViewReportByAi.matchScore,
            technicalQuestions: interViewReportByAi.technicalQuestions,
            behavioralQuestions: interViewReportByAi.behavioralQuestions,
            skillGaps: interViewReportByAi.skillGaps,
            preparationPlan: interViewReportByAi.preparationPlan
        }
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await prisma.interviewReport.findFirst({
        where: {
            id: interviewId,
            userId: req.user.id
        }
    })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await prisma.interviewReport.findMany({
        where: {
            userId: req.user.id
        },
        orderBy: {
            createdAt: "desc"
        },
        select: {
            id: true,
            title: true,
            matchScore: true,
            createdAt: true,
            updatedAt: true
        }
    })

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await prisma.interviewReport.findFirst({
        where: {
            id: interviewReportId,
            userId: req.user.id
        }
    })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({
        resume: resume || "",
        jobDescription,
        selfDescription: selfDescription || ""
    })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }

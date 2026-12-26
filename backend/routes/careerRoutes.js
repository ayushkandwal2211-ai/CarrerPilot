
const express = require('express')
const router = express.Router()

const careerData = {
    'AI / ML Engineer': {
        interests: ['Artificial Intelligence'],
        skills: ['Programming', 'Problem Solving', 'Data Analysis'],
        roadmap: [
            'Strengthen Python programming',
            'Learn NumPy and Pandas',
            'Study Machine Learning fundamentals',
            'Build an ML prediction project',
            'Learn Deep Learning basics'
        ]
    },

    'Full Stack Developer': {
        interests: ['Web Development'],
        skills: ['Programming', 'Design', 'Problem Solving'],
        roadmap: [
            'Master HTML and CSS',
            'Learn JavaScript',
            'Build projects using React',
            'Learn Node.js and Express',
            'Connect applications to MongoDB',
            'Deploy a full-stack project'
        ]
    },

    'Cyber Security Analyst': {
        interests: ['Cyber Security'],
        skills: ['Programming', 'Problem Solving'],
        roadmap: [
            'Learn computer networking',
            'Understand Linux fundamentals',
            'Study cyber security basics',
            'Learn common security vulnerabilities',
            'Practice in legal cybersecurity labs'
        ]
    },

    'Data Scientist': {
        interests: ['Data Science'],
        skills: ['Programming', 'Data Analysis', 'Problem Solving'],
        roadmap: [
            'Learn Python',
            'Master NumPy and Pandas',
            'Study statistics and probability',
            'Learn data visualization',
            'Study Machine Learning',
            'Build a data science project'
        ]
    },

    'Business Analyst': {
        interests: ['Business'],
        skills: ['Communication', 'Data Analysis', 'Problem Solving'],
        roadmap: [
            'Improve communication skills',
            'Learn advanced Excel',
            'Study SQL',
            'Learn Power BI',
            'Practice business data analysis',
            'Create a business analysis portfolio'
        ]
    }
}

router.post('/recommend', (req, res) => {

    const { skills, interests } = req.body

    if (!Array.isArray(skills) || !Array.isArray(interests)) {
        return res.status(400).json({
            message: 'Skills and interests must be arrays.'
        })
    }

    if (skills.length === 0 || interests.length === 0) {
        return res.status(400).json({
            message: 'Please select at least one skill and interest.'
        })
    }

    const recommendations = Object.entries(careerData).map(
        ([career, data]) => {

            const interestMatches = data.interests.filter(item =>
                interests.includes(item)
            )

            const skillMatches = data.skills.filter(item =>
                skills.includes(item)
            )

            const interestScore =
                (interestMatches.length / data.interests.length) * 60

            const skillScore =
                (skillMatches.length / data.skills.length) * 40

            const score = Math.round(interestScore + skillScore)

            const missingSkills = data.skills.filter(item =>
                !skills.includes(item)
            )

            return {
                career,
                score,
                matchedInterests: interestMatches,
                matchedSkills: skillMatches,
                missingSkills,
                roadmap: data.roadmap
            }
        }
    )

    recommendations.sort((a, b) => b.score - a.score)

    res.json({
        message: 'Career recommendations generated successfully!',
        recommendations
    })
})

module.exports = router

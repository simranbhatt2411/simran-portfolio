export default function Portfolio() {
  const skills = [
    'SQL',
    'Python',
    'Power BI',
    'Excel',
    'Tableau',
    'Git/GitHub',
    'Jupyter Notebook',
    'Data Visualization',
    'Business Analytics',
    'Dashboard Development',
    'EDA',
    'DAX'
  ];

  const experiences = [
    {
      company: 'Mongersmint LLP',
      role: 'Remote Data Analyst & Research Intern',
      duration: 'Jun 2025 – Present',
      points: [
        'Analyzed business datasets using SQL, Python, Excel, and Power BI.',
        'Developed dashboards reducing manual reporting time by 30%.',
        'Delivered product and market insights to improve business decisions.'
      ]
    },
    {
      company: 'DRDO (Defence Research & Development Organisation)',
      role: 'Project Intern',
      duration: 'Jun 2025 – Jul 2025',
      points: [
        'Prepared analytical reports and performance summaries for optimization.',
        'Analyzed operational metrics to improve reliability and performance.'
      ]
    },
    {
      company: 'Adept Pvt Ltd',
      role: 'Development Intern & Research Analyst',
      duration: 'Feb 2025 – Apr 2025',
      points: [
        'Performed workflow analysis and reporting to improve operational efficiency.',
        'Designed monitoring and reporting modules for scalable operations.'
      ]
    },
    {
      company: 'Artfair Innovation Pvt Ltd',
      role: 'Development Intern & Research Analyst',
      duration: 'Dec 2024 – Feb 2025',
      points: [
        'Built dashboard-oriented presentation layers to improve accessibility of insights.',
        'Collaborated on data validation and reporting workflows for AI-based features.'
      ]
    },
    {
      company: 'TerraTern Pvt Ltd',
      role: 'Development Intern & Research Analyst',
      duration: 'May 2024 – Jun 2024',
      points: [
        'Integrated and analyzed API/JSON data to improve reporting accuracy.',
        'Supported recruitment workflow analysis and reporting processes.'
      ]
    }
  ];

  const projects = [
    {
      title: 'Ecommerce Revenue & Customer Insights Dashboard',
      description:
        'Built a Power BI dashboard analyzing sales trends, customer behavior, and profitability using SQL.',
      tech: 'Power BI • SQL • Excel'
    },
    {
      title: 'Customer Churn Prediction & Retention Analysis',
      description:
        'Performed exploratory data analysis using Python to identify churn patterns and retention insights.',
      tech: 'Python • Pandas • Data Analytics'
    },
    {
      title: 'Delhi Restaurant Business Intelligence & Market Analysis',
      description:
        'Analyzed pricing, ratings, cuisine trends, and competition using Python, SQL, and Power BI.',
      tech: 'SQL • Python • Power BI'
    },
    {
      title: 'Booking Behavior & Cancellation Prediction',
      description:
        'Used SQL and Python to analyze booking trends and cancellation forecasting insights.',
      tech: 'Python • SQL • Analytics'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans scroll-smooth">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] text-gray-400 uppercase mb-4">
              Data Analyst • Research Analyst • Business Analyst • Product Analyst
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Simran Bhatt
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Final-year B.Tech student with experience in data analysis,
              dashboard development, and business reporting using SQL,
              Python, Power BI, and Excel. Passionate about turning raw
              data into actionable business insights.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/simran-bhatt-a7b5b6239/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition duration-300 cursor-pointer inline-block"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/simranbhatt2411"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 hover:scale-105 transition duration-300 cursor-pointer inline-block"
              >
                GitHub
              </a>

              <a
                href="mailto:simranbhatt2411@gmail.com?subject=Portfolio%20Contact"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 hover:scale-105 transition duration-300 cursor-pointer inline-block"
              >
                Contact Me
              </a>

            
            
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2rem] p-8 border border-gray-800 shadow-2xl hover:scale-[1.02] transition duration-300">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black/40 rounded-2xl p-5 border border-gray-800">
                <h3 className="text-4xl font-bold">5+</h3>
                <p className="text-gray-400 mt-2">Internships & Projects</p>
              </div>

              <div className="bg-black/40 rounded-2xl p-5 border border-gray-800">
                <h3 className="text-4xl font-bold">30%</h3>
                <p className="text-gray-400 mt-2">Reporting Time Reduced</p>
              </div>

              <div className="bg-black/40 rounded-2xl p-5 border border-gray-800">
                <h3 className="text-4xl font-bold">SQL</h3>
                <p className="text-gray-400 mt-2">Advanced Analytics</p>
              </div>

              <div className="bg-black/40 rounded-2xl p-5 border border-gray-800">
                <h3 className="text-4xl font-bold">Power BI</h3>
                <p className="text-gray-400 mt-2">Interactive Dashboards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Technical Skills</h2>
          <div className="h-[1px] bg-gray-800 flex-1 ml-6"></div>
        </div>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="px-5 py-3 rounded-2xl bg-gray-900 border border-gray-800 hover:scale-105 hover:border-gray-500 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Experience</h2>
          <div className="h-[1px] bg-gray-800 flex-1 ml-6"></div>
        </div>

        <div className="grid gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-[2rem] p-8 hover:border-gray-600 hover:-translate-y-1 transition duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-2xl font-semibold">{exp.role}</h3>
                  <p className="text-gray-400">{exp.company}</p>
                </div>

                <span className="text-sm px-4 py-2 rounded-full bg-black border border-gray-700 w-fit">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-3 text-gray-300">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <span>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Projects</h2>
          <div className="h-[1px] bg-gray-800 flex-1 ml-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-[2rem] p-8 hover:-translate-y-2 hover:border-gray-500 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="inline-block px-4 py-2 rounded-full bg-black border border-gray-700 text-sm">
                {project.tech}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-[2rem] p-10 text-center hover:border-gray-600 transition duration-300">
          <h2 className="text-4xl font-bold mb-4">
            Let’s Work Together
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Open to Data Analyst, Business Analyst, Frontend Developer,
            and Research Analyst opportunities including remote internships
            and fresher roles.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:simranbhatt2411@gmail.com"
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition duration-300 cursor-pointer inline-block"
            >
              simranbhatt2411@gmail.com
            </a>

            <a
              href="tel:+917007611614"
              className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 hover:scale-105 transition duration-300 cursor-pointer inline-block"
            >
              +91 7007611614
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

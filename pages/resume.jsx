import Head from "next/head";

import {Badge} from "@/components/ui/badge";

const skillGroups = [
	{
		label: "Frontend",
		tone: "blue",
		skills: [
			"Angular",
			"React",
			"Next.js",
			"TypeScript",
			"JavaScript",
			"HTML",
			"CSS",
		],
	},
	{
		label: "Backend & Data",
		tone: "green",
		skills: [
			"Node.js",
			"Go",
			"REST APIs",
			"SQL",
			"MySQL",
			"SQL Server",
			"PostgreSQL",
			"Snowflake",
			"ETL pipelines",
			"Tableau",
			"SAS",
		],
	},
	{
		label: "DevOps & Tools",
		tone: "gold",
		skills: [
			"AWS",
			"Docker",
			"Jenkins",
			"Git",
			"Cloudflare Pages",
			"Claude",
		],
	},
	{
		label: "Practices",
		tone: "red",
		skills: [
			"Agile",
			"Jest unit testing",
			"Code review",
			"Mentoring",
		],
	},
];

const jobs = [
	{
		title: "Senior Software Developer",
		company: "Capital One",
		companyNote: "formerly Discover Financial Services, acquired 2025",
		location: "West Valley, UT",
		dates: "July 2016 - Present",
		highlights: [
			"Build and maintain internal applications, including SQL queries, Node REST APIs in Docker, AWS infrastructure, and Angular and React front ends written in TypeScript, JavaScript, and CSS.",
			"Led the work to combine Discover's and Capital One's employee hierarchy data during the merger. Wrote the SQL and ETL pipelines that supply it to 7 teams, and built the React front end that 1,000+ managers use to look up team structure, roles, and job expectations.",
			"Helped convert a metrics reporting app from React to Angular. About 2,000 account managers and team leaders use it to review agent performance and coach their agents. I added caching that cut the time to move between pages from 1.5-2 seconds to about 0.5 seconds.",
			"Built a memo tool that 300+ customer service agents use to write consistent call notes. It saves each agent at least 2 hours a week.",
			"Built an attendance tracker for 1,000+ users that records late arrivals and missed shifts, including the Node APIs, front end, and Tableau reports.",
			"Built a KPI reporting site that won an award at a 2023 company hackathon and was later released to production teams in customer service and back office at Discover. Users can see the metrics behind each KPI and check how it was calculated.",
			"Rebuilt 5 internal ColdFusion applications in React, including memo, coaching, and performance management tools. Later helped lead the team's move to Angular by teaching developers Angular patterns.",
			"Built a shared library of components, such as calendars and tables, used by 26 developers on 2 teams.",
			"Tuned SQL queries and indexes in MySQL, SQL Server, and PostgreSQL, and built summary tables to speed up reporting.",
			"Mentored 8+ developers, onboarded 5 new team members, reviewed code, and wrote Jest tests to meet the team's 80% coverage standard.",
			"Work on an Agile team, using Git for version control and Jenkins to automate deployments.",
			"Used Claude Skills to automate package vulnerability updates, saving about 6 hours a month.",
			"Built ETL jobs and reports in SAS for Discover, then moved the ETL jobs to Tableau Prep to fix recurring Snowflake connection failures.",
		],
	},
	{
		title: "Personal Loans Associate",
		company: "Discover Financial Services",
		location: "West Valley, UT",
		dates: "August 2013 - July 2016",
		highlights: [
			"Helped customers find personal loans that fit their needs, then moved into software development at the same company.",
			"Spotted a suspicious loan applicant during a call and traced him to several funded, unfunded, and known fraud accounts. Reported the pattern, which led to a process change that helped reduce the number of fraudulent loans being funded.",
		],
	},
];

const projects = [
	{
		name: "Blogging platform",
		tech: "Next.js",
		description:
			"A blog where a \"like\" only counts after the reader has scrolled through 90% of the post.",
	},
	{
		name: "DaysToHalloween.com",
		tech: "Cloudflare Pages",
		description:
			"A Halloween countdown that becomes an interactive themed page during the holiday.",
	},
	{
		name: "Go Todo API",
		tech: "Go, Gin",
		description:
			"A REST API for creating and managing tasks.",
		link: "https://github.com/dead-alchemy/go-todo",
		linkLabel: "github.com/dead-alchemy/go-todo",
	},
];

const Resume = () => {
	return (
		<>
			<Head>
				<title>David Nicholas: Resume</title>
				<meta property="og:site_name" content="David Nicholas"></meta>
				<link rel="canonical" href="https://www.dnicholas.me"></link>
				<meta name="description" content="David Nicholas: Resume" />
				<meta
					property="og:title"
					content="David Nicholas: Resume"
				></meta>
				<meta property="og:type" content="article"></meta>
				<meta
					property="og:article:published_time"
					content="2022-01-01"
				/>
				<meta property="og:article:author" content="David Nicholas" />
				<meta
					property="og:url"
					content={`https://www.dnicholas.me/resume`}
				></meta>
				<meta property="og:locale" content="en_US"></meta>
				<meta name="msapplication-starturl" content="/"></meta>
				<meta name="theme-color" content="#0c457d"></meta>
				<meta name="msapplication-TileColor" content="#0c457d"></meta>
			</Head>

			<div className="resume mx-auto flex w-full max-w-[720px] flex-col gap-10 bg-background px-4 py-12 sm:px-8 sm:py-16">
				<div className="flex flex-col gap-2">
					<h1 className="text-[32px] leading-tight sm:text-[40px]">
						David Nicholas
					</h1>
					<div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted-foreground">
						<a
							href="tel:+18013098163"
							className="transition-colors hover:text-foreground"
						>
							1 (801) 309-8163
						</a>
						<span>/</span>
						<a
							href="mailto:david@dnicholas.me"
							className="transition-colors hover:text-foreground"
						>
							david@dnicholas.me
						</a>
						<span>/</span>
						<span>Salt Lake City, UT</span>
						<span>/</span>
						<a
							href="https://github.com/dead-alchemy"
							className="transition-colors hover:text-foreground"
						>
							github.com/dead-alchemy
						</a>
					</div>
				</div>

				<div className="flex flex-col gap-4">
					<h2 className="text-xl">Summary</h2>
					<p className="text-muted-foreground">
						I&apos;m a full stack developer with 10 years of experience at
						Discover and now Capital One. I build internal tools with
						Angular, React, Node, and SQL, and I work on everything from
						the database to the front end. I&apos;ve also mentored 8+
						developers and helped my team move from React to Angular.
					</p>
				</div>

				<div className="flex flex-col gap-5 border-t border-border pt-10">
					<h2 className="text-xl">Skills</h2>
					{skillGroups.map((group) => (
						<div key={group.label} className="resume-skills flex flex-col gap-2">
							<h3 className="text-sm font-semibold">
								{group.label}
							</h3>
							<div className="resume-badges flex flex-wrap gap-2">
								{group.skills.map((skill) => (
									<Badge key={skill} tone={group.tone}>
										{skill}
									</Badge>
								))}
							</div>
						</div>
					))}
				</div>

				<div className="flex flex-col gap-8 border-t border-border pt-10">
					<h2 className="text-xl">Experience</h2>
					{jobs.map((job) => (
						<div key={job.title} className="flex flex-col gap-3">
							<div>
								<h3 className="text-lg font-semibold">
									{job.title}
								</h3>
								<div className="text-sm italic text-muted-foreground">
									{job.company}
									{job.companyNote && ` (${job.companyNote})`}
								</div>
								<div className="text-sm text-muted-foreground">
									{job.location} · {job.dates}
								</div>
							</div>
							{job.highlights && (
								<ul className="list-outside list-disc space-y-2 pl-5 text-sm text-muted-foreground">
									{job.highlights.map((highlight) => (
										<li key={highlight}>{highlight}</li>
									))}
								</ul>
							)}
						</div>
					))}
				</div>

				<div className="flex flex-col gap-4 border-t border-border pt-10">
					<h2 className="text-xl">Projects</h2>
					<ul className="flex flex-col gap-3 text-sm text-muted-foreground">
						{projects.map((project) => (
							<li key={project.name}>
								<span className="font-semibold text-foreground">
									{project.name}
								</span>{" "}
								<span className="italic">({project.tech})</span>
								{" - "}
								{project.description}
								{project.link && (
									<>
										{" "}
										<a
											href={project.link}
											className="underline transition-colors hover:text-foreground"
										>
											{project.linkLabel}
										</a>
									</>
								)}
							</li>
						))}
					</ul>
				</div>

				<div className="flex flex-col gap-2 border-t border-border pt-10">
					<h2 className="text-xl">Education and Awards</h2>
					<div>
						<h3 className="text-lg font-semibold">
							Bachelor of Science in Software Design and
							Development
						</h3>
						<div className="text-sm text-muted-foreground">
							Wilmington University
						</div>
					</div>
					<div className="pt-4">
						<h3 className="text-lg font-semibold">Eagle Scout</h3>
					</div>
				</div>

				<div
					itemProp="datePublished"
					dateTime="2026-12-21"
					className="text-right text-xs text-muted-foreground"
				>
					Last Updated December 2026
				</div>
			</div>
		</>
	);
};

export default Resume;

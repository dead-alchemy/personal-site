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
			"Material UI",
			"Bootstrap",
			"UI/UX and mockups",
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
			"NoSQL",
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
			"Bash",
			"Git",
			"Cloudflare Pages",
			"Netlify",
		],
	},
	{
		label: "Practices",
		tone: "red",
		skills: [
			"Agile/Scrum",
			"Jest unit testing",
			"Code review",
			"Mentoring",
			"AI-assisted development (Claude)",
		],
	},
];

const jobs = [
	{
		title: "Senior Software Developer",
		company: "Capital One",
		companyNote: "formerly Discover Financial Services, acquired 2025",
		location: "West Valley, UT",
		dates: "July 2016 – Present",
		highlights: [
			"Own applications end to end, from database queries and Node APIs to AWS infrastructure, Angular and React front ends, and CSS styling.",
			"Led the hierarchy data integration during the Discover-to-Capital One merger, designing the SQL queries and ETL pipelines that combined two hierarchy systems and fed 7 downstream teams, including 4 critical reporting systems, affecting 3,000+ users.",
			"Built the Angular front end for the hierarchy application, giving 1,000+ managers a single view of team structure, roles, and job expectations.",
			"Developed a memo assistant tool used by 300+ customer service agents, standardizing call notes across teams and saving each agent 2–3 hours per week (600+ hours weekly overall).",
			"Built an attendance tracking application for 1,000+ users that combines HR data with team leader input to track tardies and no call/no shows, including the Node APIs, front end, and Tableau reporting.",
			"Created an AI-assisted shared component library (Calendar, Table, and other reusable components) adopted by 2 teams with 26 developers, cutting initial component delivery time by 33–50%.",
			"Migrated 5 internal applications from ColdFusion to React, including memo taking, coaching, and performance management tools, improving speed, reducing defects, and shortening development time.",
			"Helped lead the team's transition from React to Angular, mentoring developers on Angular patterns and problem solving.",
			"Mentored 8+ developers, onboarded 5 new team members, and led code reviews and pull requests; wrote Jest tests to meet an 80% coverage standard.",
		],
	},
	{
		title: "Senior Sales Associate",
		company: "Discover Financial Services",
		location: "West Valley, UT",
		dates: "August 2013 – July 2016",
		highlights: [
			"Matched customers to personal loan programs through needs assessment, building a foundation in client communication.",
		],
	},
];

const projects = [
	{
		name: "Blogging platform",
		tech: "Next.js",
		description:
			"Blog that registers a \"like\" only after a reader scrolls through 90% of a post, rewarding real engagement over clicks.",
	},
	{
		name: "DaysToHalloween.com",
		tech: "Cloudflare Pages",
		description:
			"Countdown site that switches to an interactive themed experience during Halloween.",
	},
	{
		name: "Go Todo API",
		tech: "Go, Gin",
		description:
			"REST API for managing tasks, with request validation, CORS handling, security headers, and environment-based configuration.",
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

			<div className="mx-auto flex w-full max-w-[720px] flex-col gap-10 bg-background px-4 py-12 sm:px-8 sm:py-16">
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
						Senior full stack developer with 10 years of experience
						building Angular, React, and Node applications, owning
						everything from database design and APIs to front end
						logic and CSS. Led a critical data integration during
						the Discover-to-Capital One merger, built applications
						used by thousands of employees, and has mentored 8+
						developers.
					</p>
				</div>

				<div className="flex flex-col gap-5 border-t border-border pt-10">
					<h2 className="text-xl">Skills</h2>
					{skillGroups.map((group) => (
						<div key={group.label} className="flex flex-col gap-2">
							<h3 className="text-sm font-semibold">
								{group.label}
							</h3>
							<div className="flex flex-wrap gap-2">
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
									{" — "}
									{job.location} · {job.dates}
								</div>
							</div>
							{job.highlights && (
								<ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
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
								{" — "}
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
					<h2 className="text-xl">Education</h2>
					<div>
						<h3 className="text-lg font-semibold">
							Bachelor of Science in Software Design and
							Development
						</h3>
						<div className="text-sm text-muted-foreground">
							Wilmington University
						</div>
					</div>
				</div>

				<div
					itemProp="datePublished"
					dateTime="2026-10-13"
					className="text-right text-xs text-muted-foreground"
				>
					Last Updated October 2026
				</div>
			</div>
		</>
	);
};

export default Resume;

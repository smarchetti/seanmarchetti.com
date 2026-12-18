export type Job = { company: string; title: string; from: string; to: string | null };

export const work: Job[] = [
  {
    company: "Red Ventures",
    title: "SVP of Engineering & Head of Tech, The Points Guy",
    from: "2025-09",
    to: null,
  },
  { company: "Duolingo", title: "Director of Engineering", from: "2025-01", to: "2025-08" },
  { company: "Meta", title: "Engineering Manager", from: "2020-12", to: "2025-01" },
  { company: "Grubhub", title: "Director, Engineering", from: "2019-10", to: "2020-11" },
  {
    company: "Walmart Labs",
    title: "Associate Director, Software Engineering",
    from: "2017-04",
    to: "2019-09",
  },
  {
    company: "Embark Corporation",
    title: "Chief Technology Officer",
    from: "2015-07",
    to: "2017-04",
  },
  { company: "Fino Consulting", title: "Consultant", from: "2013-05", to: "2015-07" },
  { company: "Hess Corporation", title: "Intern → Team Lead", from: "2003-05", to: "2013-04" },
];

const year = (month: string) => month.slice(0, 4);

export function span(job: Job) {
  if (job.to === null) return `${year(job.from)} – Now`;
  const [start, end] = [year(job.from), year(job.to)];
  return start === end ? start : `${start} – ${end}`;
}

export function months(from: string, to: string | null) {
  const [fy, fm] = from.split("-").map(Number);
  const now = to ? null : new Date();
  const [ty, tm] = now ? [now.getFullYear(), now.getMonth() + 1] : to!.split("-").map(Number);
  return (ty - fy) * 12 + (tm - fm) + 1;
}

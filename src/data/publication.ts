export interface PublicationItem {
	name: string;
	href: string;
	badge: string;
	date: string;
	publ: string;
}

export const publication: PublicationItem[] = [
	{
		name: "LameFrames: Optimizing Video Event Retrieval Through Strategic Integration and Individual Strategy Enhancement",
		href: "https://doi.org/10.1007/978-981-96-4291-5_22",
		badge: "BOOK CHAPTER",
		date: "2025",
		publ: "Communications in Computer and Information Science",
	},
	{
		name: "Adversarial Perturbations for License Plate Information Privacy",
		href: "https://doi.org/10.1007/978-981-96-0434-0_7",
		badge: "BOOK CHAPTER",
		date: "2024",
		publ: "Communications in Computer and Information Science",
	},
	// {
	// 	name: "Research Note",
	// 	href: "https://github.com/example/paper",
	// 	badge: "JOURNAL ARTICLE",
	// 	desc: "Showcase entries don't have to be products — a write-up, a paper repo, a one-off experiment all fit. The list is rendered in order; reorder to taste.",
	// },
];

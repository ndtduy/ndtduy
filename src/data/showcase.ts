export interface ShowcaseItem {
	name: string;
	href: string;
	stack: string;
	badge?: string;
	desc: string;
	img: string;
}

export const showcase: ShowcaseItem[] = [
	{
		name: "Vision-Language Efficient Video Event Retrieval System on Large-scale dataset",
		href: "https://github.com/chancholat/Lameframes---Vision-Transformer-video-retrieval-system",
		stack: "Similarity Search · RAG · VectorDB",
		badge: "OSS",
		desc: " Performed image retrieval using FAISS vector indexing, with CLIPs embeddings; Employed enhancements such as: PaddleOCR for Text recognition in frames, OpenAI’s Whisper for Automatic speech recognition from audio.",
		img: "showcase/lameframes.png"
	},
	{
		name: "Adversarial Pertubation System for License Plate Information Privacy Protection",
		href: "https://github.com/chancholat/adversarial_perturbation",
		stack: "PyTorch · OCR · FGSM",
		badge: "",
		desc: "In order to preserve the privacy of license plate information of public datasets, the project pursued the application of Adversarial Attack via Pertubation method.",
		img: "showcase/adversarial-examples-visualize-ideas.png"
	},
	// {
	// 	name: "Research Note",
	// 	href: "https://github.com/example/paper",
	// 	stack: "Python · Algorithms",
	// 	desc: "Showcase entries don't have to be products — a write-up, a paper repo, a one-off experiment all fit. The list is rendered in order; reorder to taste.",
	// },
];

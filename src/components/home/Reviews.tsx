import { Star } from "lucide-react";

const reviews = [
    {
        name: "김민수",
        role: "미국 UCLA 합격",
        content: "VVC 선생님들의 꼼꼼한 에세이 첨삭 덕분에 꿈에 그리던 대학에 합격할 수 있었습니다. 특히 인터뷰 준비 과정이 정말 큰 도움이 되었습니다.",
        image: null, // Placeholder if no image
    },
    {
        name: "이영희",
        role: "영국 Cambridge 합격",
        content: "처음에는 막막하기만 했는데, 체계적인 로드맵을 제시해주셔서 믿고 따라갈 수 있었습니다. 결과적으로 원하던 대학에 합격하게 되어 너무 기쁩니다.",
        image: null,
    },
    {
        name: "박지성",
        role: "캐나다 Toronto U 합격",
        content: "비자 수속부터 숙소 문제까지 세심하게 챙겨주셔서 유학 준비에만 집중할 수 있었습니다. VVC를 선택한 건 최고의 결정이었습니다.",
        image: null,
    },
];

export function Reviews() {
    return (
        <section id="reviews" className="py-24 bg-gray-50">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
                        학생들의 생생한 후기
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        VVC와 함께 합격의 꿈을 이룬 학생들의 이야기를 들어보세요.
                    </p>
                </div>

                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 pt-4 pb-8 sm:pt-0 sm:pb-0 sm:overflow-visible no-scrollbar">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="flex-none w-[85%] snap-center sm:w-auto flex flex-col rounded-2xl bg-white p-8 shadow-sm"
                        >
                            <div className="flex gap-1 text-yellow-500 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-current" />
                                ))}
                            </div>
                            <p className="flex-1 text-gray-600 mb-6">
                                "{review.content}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                    {review.name[0]}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">{review.name}</p>
                                    <p className="text-sm text-gray-500">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

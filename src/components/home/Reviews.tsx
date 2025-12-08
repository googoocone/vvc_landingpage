import { Star } from "lucide-react";

const reviews = [
    {
        name: "金敏秀",
        role: "美国 UCLA 录取",
        content: "多亏了VVC老师们细致的文书修改，我才能被梦想中的大学录取。特别是面试准备过程，给了我很大的帮助。",
        image: null,
    },
    {
        name: "李英熙",
        role: "英国剑桥大学 录取",
        content: "起初我很迷茫，但老师们提供了系统的规划路线图，让我能够安心跟随。最终被心仪的大学录取，真的非常高兴。",
        image: null,
    },
    {
        name: "朴智星",
        role: "加拿大多伦多大学 录取",
        content: "从签证办理到住宿安排，每一个细节都照顾得很周到，让我能专注于留学准备。选择VVC是我做过最好的决定。",
        image: null,
    },
];

export function Reviews() {
    return (
        <section id="reviews" className="py-24 bg-gray-50">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
                        学生真实评价
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        听听那些通过VVC实现名校梦的学生们怎么说。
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

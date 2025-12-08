"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "我是韩国地方大学在读生，可以转学到首尔名校吗？",
        answer: "当然可以。我们有很多从地方私立大学成功插班到汉阳大、建国大、东国大等首尔名校的成功案例。只要提前规划好学分和韩语成绩，逆袭名校完全不是梦。"
    },
    {
        question: "我的GPA(绩点)不高，申请插班有希望吗？",
        answer: "GPA虽然重要，但不是唯一标准。如果你韩语成绩优秀（TOPIK 4-5级），并且文书（自我介绍书、学业计划书）写得足够出彩，完全可以弥补绩点的不足。我们会挖掘你的独特优势来进行包装。"
    },
    {
        question: "韩语只有3级，能申请首尔地区的大学插班吗？",
        answer: "部分学校接受TOPIK 3级申请，但为了提高录取率，建议至少考取4级。如果时间紧迫，我们可以推荐设有校内韩语考试或双录取项目的学校，助你顺利入学。"
    },
    {
        question: "插班后需要重修很多学分吗？会延迟毕业吗？",
        answer: "插班最大的难点就是学分认定。我们会根据你的成绩单进行预评估，推荐学分认定宽容的学校和专业，并指导你选课，尽量减少重修，争取按时毕业（通常插班大三需读4个学期）。"
    },
    {
        question: "跨专业插班（转专业）难吗？",
        answer: "跨专业插班在韩国非常普遍。只要你能合理解释转专业的动机，并展现出对新专业的学习潜力（通过文书），完全可以申请。我们会帮你梳理转专业的逻辑，让面试官信服。"
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-white">
            <div className="mx-auto w-full max-w-[800px] px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
                        常见问题 (FAQ)
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        为想要升学/转学的在韩留学生解答疑惑
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border rounded-2xl transition-all duration-300 ${openIndex === index
                                    ? "border-blue-200 bg-blue-50/30 shadow-sm"
                                    : "border-gray-200 bg-white hover:border-blue-100"
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                                className="flex w-full items-center justify-between p-6 text-left focus-visible:outline-none"
                            >
                                <span className={`text-lg font-medium pr-8 ${openIndex === index ? "text-blue-700" : "text-gray-900"}`}>
                                    {faq.question}
                                </span>
                                <span className={`flex-shrink-0 rounded-full p-1 transition-colors ${openIndex === index ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"}`}>
                                    {openIndex === index ? (
                                        <Minus className="h-5 w-5" />
                                    ) : (
                                        <Plus className="h-5 w-5" />
                                    )}
                                </span>
                            </button>
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t bg-gray-50 py-12">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <span>VVC</span>
                        </Link>
                        <p className="text-sm text-gray-500">
                            꿈을 향한 여정, VVC가 함께합니다.
                            <br />
                            최고의 유학 컨설팅 서비스를 경험해보세요.
                        </p>
                    </div>
                    {/* <div className="flex flex-col gap-2">
                        <h3 className="font-semibold">서비스</h3>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            미국 유학
                        </Link>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            영국 유학
                        </Link>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            유럽 유학
                        </Link>
                    </div> */}
                    <div className="flex flex-col gap-2">
                        <h3 className="font-semibold">회사</h3>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            소개
                        </Link>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            강사진
                        </Link>
                        <Link href="#" className="text-sm text-gray-500 hover:underline">
                            오시는 길
                        </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="font-semibold">문의</h3>
                        <p className="text-sm text-gray-500">02-1234-5678</p>
                        <p className="text-sm text-gray-500">help@vvc.com</p>
                        <p className="text-sm text-gray-500">서울시 강남구 테헤란로 123</p>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-gray-500">
                    © 2025 VVC Consulting. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

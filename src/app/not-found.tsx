import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
export default function NotFound() { return <div className="py-16 text-center"><p className="font-display text-7xl text-gold">404</p><h1 className="mt-3 text-3xl font-semibold">단서가 여기서 끊겼습니다</h1><p className="mt-2 text-muted">주소가 바뀌었거나 없는 페이지입니다.</p><div className="mt-6 flex justify-center gap-3"><Link className={buttonVariants({ variant: "primary" })} href="/">홈으로</Link><Link className={buttonVariants()} href="/search/">검색하기</Link></div></div>; }

"use client"
import { useRouter } from 'next/navigation'


export default function Home() {
  const router = useRouter()
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <button
          onClick={() => router.push('/login')}
          className="w-50 h-20 bg-neutral-200 border-2 border-amber-400 cursor-pointer hover:bg-neutral-300"
      >login</button>
    </div>
  );
}

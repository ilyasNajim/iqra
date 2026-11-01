export default function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -top-32 end-[-8rem] h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-3xl" />
      <div className="animate-blob absolute top-1/3 start-[-10rem] h-[26rem] w-[26rem] rounded-full bg-sun/20 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute bottom-[-10rem] end-1/4 h-[24rem] w-[24rem] rounded-full bg-cyan-300/20 blur-3xl [animation-delay:-12s]" />
    </div>
  );
}

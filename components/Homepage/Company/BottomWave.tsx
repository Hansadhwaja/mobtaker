interface BottomWaveProps {
  color: string
}

const BottomWave = ({ color }: BottomWaveProps) => {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 overflow-hidden ${color} opacity-70`}
    >
      <svg
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="h-full w-full opacity-20 transition-opacity duration-300 group-hover:opacity-40"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 45 C80 100 140 0 220 45 S340 100 400 35 V100 H0 Z" />
      </svg>
    </div>
  )
}

export default BottomWave

export function AnimatedBackground() {
  return (
    <>
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="todo-bg-blob todo-bg-blob-a" />
        <div className="todo-bg-blob todo-bg-blob-b" />
        <div className="todo-bg-blob todo-bg-blob-c" />
      </div>

      <style>{`
        .todo-bg-blob {
          position: fixed;
          z-index: 0;
          pointer-events: none;
          border-radius: 9999px;
          filter: blur(80px);
        }
        .todo-bg-blob-a {
          top: -10%;
          left: -6rem;
          width: 420px;
          height: 420px;
          background: var(--primary);
          opacity: 0.14;
          animation: drift-a 26s ease-in-out infinite;
        }
        .todo-bg-blob-b {
          top: 20%;
          right: -15%;
          width: 360px;
          height: 360px;
          background: var(--chart-3);
          opacity: 0.12;
          animation: drift-b 32s ease-in-out infinite;
        }
        .todo-bg-blob-c {
          bottom: -15%;
          left: 30%;
          width: 480px;
          height: 480px;
          background: var(--chart-4);
          opacity: 0.1;
          animation: drift-c 38s ease-in-out infinite;
        }
        @keyframes drift-a {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, 40px) scale(1.08); }
        }
        @keyframes drift-b {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 30px) scale(0.95); }
        }
        @keyframes drift-c {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -50px) scale(1.05); }
        }
        @media (prefers-reduced-motion: reduce) {
          .todo-bg-blob { animation: none; }
        }
      `}</style>
    </>
  )
}

export default AnimatedBackground
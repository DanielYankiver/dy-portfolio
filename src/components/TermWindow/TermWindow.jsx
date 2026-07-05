import useReveal from '../../hooks/useReveal';

// Shared terminal-window chrome; frame styles live in App.css.
function TermWindow({ title, children, className = '' }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`term-window ${visible ? 'term-window--on' : ''} ${className}`}
    >
      <div className="term-window__bar">
        <span className="term-window__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="term-window__title">{title}</span>
      </div>
      <div className="term-window__body">{children}</div>
    </div>
  );
}

export default TermWindow;

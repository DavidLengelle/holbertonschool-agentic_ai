export default function Header() {
  return (<header>
    <div className="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">
      <a href="#top"><span>Agentic AI</span></a>
      <nav>
        <ul>
          <li>
            <a href="#about-section">About</a>
          </li>
          <li>
            <a href="#features-section">Features</a>
          </li>
          <li>
            <a href="#insights-section">Insights</a>
          </li>
          <li>
            <a href="#contact-section">Contact</a>
          </li>
        </ul>
        <a href="#">Enroll now</a>
      </nav>
    </div>
  </header>
  );
}

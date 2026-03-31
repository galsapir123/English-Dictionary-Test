export default function About() {
  return (
    <div className="page-container">
      <h1 className="page-title">About</h1>

      {/* About the website */}
      <div className="about-card">
        <h2>About GalsDictionary</h2>
        <p>
          GalsDictionary is a clean and easy-to-use English dictionary application.
          Simply type any English word on the Home page and instantly see all its
          meanings, grouped by part of speech (noun, verb, adjective, etc.).
          Every search is automatically saved so you can review your history anytime.
        </p>
      </div>

      {/* How to use it */}
      <div className="about-card">
        <h2>How to Use</h2>
        <p>
          Type a word in the search box on the Home page and press <strong>Search</strong> (or hit Enter).
          The app will fetch the word's definitions from the free Dictionary API and display them.
          Visit the <strong>History</strong> page to see all words you have looked up, with the exact date and time of each search.
        </p>
      </div>

      {/* Developer details */}
      <div className="about-card">
        <h2>Developer Details</h2>
        <ul>
          <li><strong>Name:</strong> Gal Sapir</li>
          <li><strong>Profession:</strong> Full Stack Developer</li>
          <li><strong>Technologies:</strong> React, TypeScript, CSS, Dictionary API</li>
          <li><strong>API:</strong> https://api.dictionaryapi.dev</li>
        </ul>
      </div>
    </div>
  );
}

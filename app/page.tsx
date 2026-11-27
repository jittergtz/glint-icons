import { IconGallery } from "../components/icon-gallery";
import { ThemeToggle } from "../components/theme-toggle";

export default function Home() {
  return (
    <main className="showcase">
      <header className="showcase-header">
        <h1>Glint</h1>
        <div className="header-detail">
          <p>Bring a little extra to your software.</p>
          <ThemeToggle />
        </div>
      </header>

      <IconGallery />
    </main>
  );
}

import Logo from "./logo/Logo";
import LogoDark from "./logo/LogoDark";

function Container({ title, dark, children }) {
  const theme = dark ? "[#101828]" : "white";
  const text = dark ? "white" : "[#101828]";
  const logo = !dark ? <LogoDark /> : <Logo />;

  return (
    <section
      id={title}
      className={`bg-${theme} min-h-screen pt-12 p-2 md:p-8 xl:p-12`}
    >
      <h2
        className={`flex items-center text-3xl font-semibold text-${text} mb-6 gap-4 border-b-1 ${
          dark ? "border-white/20" : "border-black/20"
        } pb-4`}
      >
        <span>{logo}</span>
        {title}
      </h2>
      <div
        className={`bg-${theme} mx-0 p-2 md:mx-10 md:p-10 rounded-lg flex flex-col md:border-1 border-black/20`}
      >
        {children}
      </div>
    </section>
  );
}

export default Container;

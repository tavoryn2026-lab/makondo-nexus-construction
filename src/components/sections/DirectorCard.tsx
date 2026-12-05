interface DirectorCardProps {
  name: string;
  role: string;
  roles: readonly string[];
  diploma: { title: string; detail: string };
}

/**
 * Typographic profile card shown in place of a portrait. It states only
 * verified facts, so the About page reads as finished without a photo and
 * without a placeholder. A photo, once supplied with permission, replaces
 * it through `director.photo` in src/content/about.ts.
 */
export function DirectorCard({ name, role, roles, diploma }: DirectorCardProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <div className="relative border border-charcoal-800 bg-charcoal-950 blueprint-grid p-8 text-white sm:p-10">
      <div
        aria-hidden="true"
        className="absolute -top-3 -right-3 h-20 w-20 border-t-4 border-r-4 border-green-500"
      />
      <div
        aria-hidden="true"
        className="flex size-20 items-center justify-center border-2 border-blue-400 font-display text-3xl font-extrabold text-blue-400 font-stretch-expanded"
      >
        {initials}
      </div>
      <p className="mt-8 font-display text-h3 font-bold">{name}</p>
      <p className="mt-1 text-steel-300">{role}, Makondo Nexus</p>
      <dl className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
        <div>
          <dt className="font-mono text-xs tracking-widest text-steel-400 uppercase">Site roles</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {roles.map((item) => (
              <span key={item} className="border border-white/20 px-2.5 py-1">
                {item}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs tracking-widest text-steel-400 uppercase">
            Qualification
          </dt>
          <dd className="mt-2">
            {diploma.title}
            <span className="block text-steel-300">{diploma.detail}</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

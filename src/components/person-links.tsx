import { Ink } from "@/components/ink";
import type { Person } from "@/lib/team";

export function PersonLinks({ person, seed }: { person: Person; seed: number }) {
  return person.links.map((link, n) => (
    <a key={link.label} href={link.href} aria-label={`${link.label}, ${person.name}`}>
      <Ink seed={seed + n + 2}>{link.label}</Ink>
    </a>
  ));
}

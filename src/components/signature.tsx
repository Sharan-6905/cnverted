import { Ink } from "@/components/ink";
import { PersonLinks } from "@/components/person-links";
import type { Founder } from "@/lib/team";

/** How a founder signs off: name, role, and where to reach them. */
export function Signature({ person }: { person: Founder }) {
  return (
    <>
      <p className="signed founder">
        <Ink seed={1}>{`${person.fullName ?? person.name}, ${person.role}`}</Ink>
      </p>
      <ul className="people">
        <li>
          <a href={`mailto:${person.email}`}>
            <Ink seed={5}>{person.email}</Ink>
          </a>
          <PersonLinks person={person} seed={0} />
        </li>
      </ul>
    </>
  );
}

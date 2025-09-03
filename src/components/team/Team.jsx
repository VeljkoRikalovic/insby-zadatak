import Container from "../Container";
import MemberCard from "./MemberCard";

function Team() {
  const members = [
    {
      img: "/team/team_member_1.jpg",
      name: "Dr. Olivia Rhye",
      role: "Senior Veterinarian",
      links: [
        "https://www.x.com",
        "https://www.linkedin.com",
        "https://www.dribbble.com",
      ],
    },
    {
      img: "/team/team_member_2.jpg",
      name: "Phoenix Baker",
      role: "Asst. Veterinarian",
      links: [
        "https://www.x.com",
        "https://www.linkedin.com",
        "https://www.dribbble.com",
      ],
    },
    {
      img: "/team/team_member_3.jpg",
      name: "Lana Steiner",
      role: "Resident Veterinarian",
      links: [
        "https://www.x.com",
        "https://www.linkedin.com",
        "https://www.dribbble.com",
      ],
    },
    {
      img: "/team/team_member_4.jpg",
      name: "Demi Wilkinson",
      role: "Intern Veterinarian",
      links: [
        "https://www.x.com",
        "https://www.linkedin.com",
        "https://www.dribbble.com",
      ],
    },
  ];

  return (
    <Container title="Our Team">
      <div className="flex flex-wrap items-center">
        {members.map((member) => (
          <MemberCard key={member.name} member={member} />
        ))}
      </div>
    </Container>
  );
}

export default Team;

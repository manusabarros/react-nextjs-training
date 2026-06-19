import { FC } from "react";

interface ProfileCardProps {
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
}

interface TeamSectionProps {
  title: string;
}

const ProfileCard: FC<ProfileCardProps> = ({ name, role, bio, avatarUrl }) => {
  return (
    <div className="profile-card">
      <img src={avatarUrl} alt="profile-img" />
      <h3>{name}</h3>
      <h4>{role}</h4>
      <p>{bio}</p>
    </div>
  );
}

const TeamSection: FC<TeamSectionProps> = ({ title }) => {
  return (
    <section>
      <h2>{title}</h2>
      <div className="team-grid">
        <ProfileCard
          name="Alex Johnson"
          role="Frontend Developer"
          bio="Loves building clean, accessible interfaces."
          avatarUrl="https://robohash.org/alex"
        />
        <ProfileCard
          name="Sara Müller"
          role="UX Designer"
          bio="Passionate about user-centred design."
          avatarUrl="https://robohash.org/sara"
        />
        <ProfileCard
          name="Manuel Sabarros"
          role="Frontend Developer"
          bio="Loves building clean, accessible interfaces."
          avatarUrl="https://robohash.org/manuel"
        />
        <ProfileCard
          name="John Doe"
          role="UX Designer"
          bio="Passionate about user-centred design."
          avatarUrl="https://robohash.org/john"
        />
      </div>
    </section>
  );
}

const ReactEssentials1Page = () => {
    return <TeamSection title="Meet Our Team" />;
};

export default ReactEssentials1Page;

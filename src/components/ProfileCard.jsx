import useObjectUrl from '../hooks/useObjectUrl';

export default function ProfileCard({ profile }) {
  const photoUrl = useObjectUrl(profile.photo);
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <article className="profile-card">
      <div className="profile-top">
        {photoUrl ? (
          <img className="avatar" src={photoUrl} alt={`Photo of ${profile.name}`} />
        ) : (
          <div className="avatar avatar-initials" aria-hidden="true">
            {initials}
          </div>
        )}
        <div>
          <h3>{profile.name}</h3>
          <p className="meta">
            ID {profile.studentId} · Year {profile.year}
          </p>
          <p className="major">{profile.major}</p>
        </div>
      </div>

      <p className="bio">{profile.bio}</p>
      <p className="bio-count">bio: {profile.bio.length} / 200</p>

      {profile.skills.length > 0 && (
        <ul className="tags readonly" aria-label="Skills">
          {profile.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

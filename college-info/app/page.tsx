import { colleges } from "../data/colleges";

export default function Home() {
  return (
    <div style={{ padding: 30 }}>
      <h1>Top Colleges</h1>

      {colleges.map((college) => (
        <div
          key={college.id}
          style={{
            marginBottom: 25,
            padding: 20,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        >
          <h2>{college.name}</h2>
          <p><b>Location:</b> {college.location}</p>
          <p><b>Ranking:</b> {college.ranking}</p>

          <h4>Courses:</h4>
          <ul>
            {college.courses.map((course, i) => (
              <li key={i}>{course}</li>
            ))}
          </ul>

          <p><b>Email:</b> {college.contact.email}</p>
          <p><b>Phone:</b> {college.contact.phone}</p>
        </div>
      ))}
    </div>
  );
}

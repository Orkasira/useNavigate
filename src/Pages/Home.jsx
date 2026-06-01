import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <>
      <div>
        <h1>Home Page</h1>

        <button onClick={goToDashboard}>Go To Dashboard</button>
      </div>
    </>
  );
}

export default Home;

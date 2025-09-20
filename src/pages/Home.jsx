import React from "react";
import MenuList from "../components/MenuList";
function Home() {
  return (
    <div className="home-container">
      
      <section className="home-content">
        <h2>
          <span>Welcome to the</span>
          <span>Frontend Quiz!</span>
        </h2>
        <p><i>Pick any subject to get started</i></p>
      </section>
      
      <section className="home-nav-list">
        <MenuList />
      </section>
    
    </div>
  );
}

export default Home;

import React from "react";
import { Link } from "gatsby";

const Layout = ({ children }) => {
  return (
    <div style={{ 
      margin: "0 auto", 
      maxWidth: "800px", 
      padding: "0 1rem",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>
      <header style={{ 
        marginBottom: "2rem", 
        padding: "1rem 0",
        borderBottom: "1px solid #ddd"
      }}>
        <nav>
          <ul style={{ 
            display: "flex", 
            listStyle: "none", 
            padding: 0,
            margin: 0,
            gap: "1.5rem"
          }}>
            <li>
              <Link 
                to="/" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333",
                  fontWeight: "bold"
                }}
                activeStyle={{ color: "#007acc" }}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/blog" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333",
                  fontWeight: "bold"
                }}
                activeStyle={{ color: "#007acc" }}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333",
                  fontWeight: "bold"
                }}
                activeStyle={{ color: "#007acc" }}
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      
      <main style={{ flex: 1 }}>
        {children}
      </main>
      
      <footer style={{ 
        marginTop: "3rem", 
        padding: "1.5rem 0", 
        borderTop: "1px solid #ddd",
        textAlign: "center",
        color: "#666"
      }}>
        <p>© {new Date().getFullYear()} My Gatsby Blog. Built with ❤️ and Gatsby.</p>
      </footer>
    </div>
  );
};

export default Layout;
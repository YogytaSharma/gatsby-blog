import React from "react";
import { Link, graphql } from "gatsby";
import Layout from "../components/layout";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const IndexPage = ({ data }) => {
  const posts = data.allMdx.nodes.slice(0, 3);

  return (
    <Layout>
      <h1>Welcome to My Gatsby Blog</h1>
      <p>This is a blog built with Gatsby and MDX. Check out the latest posts below!</p>
      
      <h2>Latest Posts</h2>
      <div>
        {posts.map((post) => {
          const image = getImage(post.frontmatter.featuredImage);
          return (
            <article key={post.id} style={{ marginBottom: "2rem", padding: "1rem", border: "1px solid #eee", borderRadius: "8px" }}>
              <Link to={post.fields.slug}>
                <h3 style={{ marginBottom: "0.5rem", color: "#333" }}>{post.frontmatter.title}</h3>
              </Link>
              <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "1rem" }}>
                Posted on {post.frontmatter.date}
              </p>
              {image && (
                <GatsbyImage
                  image={image}
                  alt={post.frontmatter.title}
                  style={{ marginBottom: "1rem", borderRadius: "4px" }}
                />
              )}
              <p style={{ marginBottom: "1rem" }}>{post.excerpt}</p>
              <Link 
                to={post.fields.slug}
                style={{
                  display: "inline-block",
                  padding: "0.5rem 1rem",
                  backgroundColor: "#007acc",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "4px",
                  fontSize: "0.9rem"
                }}
              >
                Read more
              </Link>
            </article>
          );
        })}
      </div>
      
      <div style={{ marginTop: "2rem", textAlign: "center" }}>
        <Link 
          to="/blog" 
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#333",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold"
          }}
        >
          View all blog posts →
        </Link>
      </div>
    </Layout>
  );
};

export const query = graphql`
  query {
    allMdx(sort: { frontmatter: { date: DESC } }, limit: 3) {
      nodes {
        id
        fields {
          slug
        }
        excerpt(pruneLength: 150)
        frontmatter {
          title
          date(formatString: "MMMM DD, YYYY")
          featuredImage {
            childImageSharp {
              gatsbyImageData(width: 400)
            }
          }
        }
      }
    }
  }
`;

export default IndexPage;

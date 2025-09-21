import React from "react";
import { Link, graphql } from "gatsby";
import Layout from "../components/layout";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const BlogPage = ({ data }) => {
  const posts = data.allMdx.nodes;

  return (
    <Layout>
      <h1>Blog Posts</h1>
      <div>
        {posts.map((post) => {
          const image = getImage(post.frontmatter.featuredImage);
          return (
            <article key={post.id} style={{ marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid #eee" }}>
              <Link to={post.fields.slug}>
                <h2>{post.frontmatter.title}</h2>
              </Link>
              <p>Posted on {post.frontmatter.date} by {post.frontmatter.author}</p>
              {image && (
                <GatsbyImage
                  image={image}
                  alt={post.frontmatter.title}
                  style={{ marginBottom: "1rem" }}
                />
              )}
              <p>{post.excerpt}</p>
              <div>
                Tags:{" "}
                {post.frontmatter.tags.map((tag, index) => (
                  <span key={index} style={{ 
                    backgroundColor: "#f0f0f0", 
                    padding: "0.2rem 0.5rem", 
                    borderRadius: "4px", 
                    marginRight: "0.5rem",
                    fontSize: "0.8rem"
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link to={post.fields.slug}>Read more</Link>
            </article>
          );
        })}
      </div>
    </Layout>
  );
};

export const query = graphql`
  query {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        id
        fields {
          slug
        }
        excerpt(pruneLength: 150)
        frontmatter {
          title
          author
          date(formatString: "MMMM DD, YYYY")
          tags
          featuredImage {
            childImageSharp {
              gatsbyImageData(width: 600)
            }
          }
        }
      }
    }
  }
`;

export default BlogPage;
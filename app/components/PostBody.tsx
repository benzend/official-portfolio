interface IPostBodyProps {
  html: string;
}

export const PostBody = ({ html }: IPostBodyProps) => {
  return <div className="bs-prose" dangerouslySetInnerHTML={{ __html: html }} />;
};

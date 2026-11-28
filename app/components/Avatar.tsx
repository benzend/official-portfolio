import Image from 'next/image';

interface IAvatarProps {
  name: string;
  picture: string;
}

export const Avatar = ({ name, picture }: IAvatarProps) => {
  return (
    <div className="bs-author">
      {picture ? (
        <Image src={picture} alt="" width={32} height={32} />
      ) : null}
      <span>{name}</span>
    </div>
  );
};

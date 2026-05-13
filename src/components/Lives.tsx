interface Props {
  lives: number;
}

const Lives = ({ lives }: Props) => {
  return (
    <div className="flex gap-2">
      {Array.from({ length: lives }).map((_, index) => (
        <span key={index} className="text-3xl">
          ❤️
        </span>
      ))}
    </div>
  );
};

export default Lives;
export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-[5px]">
      {items.map((item) => (
        <li key={item} className="rounded-[5px] bg-raise px-2 py-0.5 text-[13px]">
          {item}
        </li>
      ))}
    </ul>
  );
}

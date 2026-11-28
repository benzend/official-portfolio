import { parseISO, format } from 'date-fns';

interface IDateFormatterProps {
  dateString: string;
}

export const DateFormatter = ({ dateString }: IDateFormatterProps) => {
  const date = parseISO(dateString);
  return <time dateTime={dateString}>{format(date, 'LLLL d, yyyy')}</time>;
};

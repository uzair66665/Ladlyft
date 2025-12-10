import moment from 'moment';
import PersonSVG from '../assets/icons/Person';
import { OtherCategory } from '../assets/icons/OtherCategory';
import { Relationship } from '../assets/icons/Relationship';
import { Work } from '../assets/icons/Work';
import { OverallSvg } from '../assets/icons/OverallSvg';

export const getCustomInterval = (
  startDate: any,
  endDate: any,
  maxLabels: number,
) => {
  const start = moment(`${startDate}`);
  const end = moment(`${endDate}`);
  const totalDays = end.diff(start, 'days'); // Get the total number of days between start and end

  // Determine the interval based on total days and the desired number of labels
  const interval = Math.ceil(totalDays / maxLabels);

  return interval;
};

export const getLabelInterval = (
  modeInterval: string,
  date: {startDate: any; endDate: any},
) => {
  switch (modeInterval) {
    case 'yearly':
      return 15; // Skip every 15 days for yearly view
    case 'monthly':
      return 6; // Adjust this as per requirement (e.g., every 2 days for monthly)
    case 'weekly':
      return 2; // Show every day for weekly
    case 'daily':
      return 1; // Show every day for daily
    case 'custom':
      return getCustomInterval(date?.startDate, date?.endDate, 7); // Use a custom interval if provided
    default:
      return 1; // Default to showing every day
  }
};

export const getColor = (category: any) => {
  switch (category) {
    case 'personal':
      return '#385ff9';
    case 'relationship':
      return '#F35B2F';
    case 'overall':
      return '#59d23b';
    case 'work':
      return '#f69807';
    default:
      return '#000000';
  }
};

export const getScoreColor = (tag: string) =>{
  switch(tag){
    case 'dangerCount':
      return {color: '#F35B2F' , bg:'#FFE5DD'};
    case 'warningCount':
      return {color: '#F6980A', bg: '#FAEAD1'};
    case 'goodCount':
      return {color:'#4ECF2E', bg:'#D6F2CF'};
    default:
      return {color:'#000000', bg:'#000000'};
  }
}

export const getButtonColor = (status: string) => {
  switch (status) {
    case 'COMPLETED':
      return {
        borderColor: '#6068ff',
        backgroundColor: '#e0e5ff',
      };
    case 'INPROGRESS':
      return {
        borderColor: '#fea724',
        backgroundColor: '#ffe5c3',
      };
    case 'DIDNOT':
      return {
        borderColor: '#fd2424',
        backgroundColor: '#ffc2c0',
      };
  }
};

export const getButtonTextColor = (status: string) => {
  switch (status) {
    case 'COMPLETED':
      return {
        color: '#3d63fa',
      };
    case 'INPROGRESS':
      return {
        color: '#f69709',
      };
    case 'DIDNOT':
      return {
        color: '#f60809',
      };
  }
};


export const getIcon = (tag: string) =>{
  switch(tag.toLowerCase()){
    case 'personal':
      return <PersonSVG color='#385FF9' />
    case 'relationship':
      return <Relationship color='#385FF9' />
    case 'work':
      return <Work color='#385FF9' />
    case 'overall':
      return <OverallSvg color='#385FF9' />
    default:
      return <OtherCategory/>
  }
}

export const hexToRgba = (hex: string, opacity: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export const isColorLight = (color: string) => {
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
};
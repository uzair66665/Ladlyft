interface Tag {
  id: string;
  label: string;
  color: string;
}

export const tags: Tag[] = [
  {id: 'overall', label: '#overall', color: '#d8f3dc'},
  {id: 'personal', label: '#personal', color: '#ccd5ff'},
  {id: 'relationship', label: '#relationship', color: '#ffdddd'},
  {id: 'test', label: '#test', color: '#e6dbff'},
  {id: 'test-123', label: '#test-123', color: '#fef9c3'},
  {id: 'test-doc', label: '#test-doc', color: '#d8f3dc'},
  {
    id: 'this is the testing catagory',
    label: '#this is the testing catagory',
    color: '#e5e5e5',
  },
  {id: 'work', label: '#work', color: '#fde4cf'},
];

type Category = {
  id: string;
  title: string;
  color: string;
};

export const categories: Category[] = [
  {id: '1', title: 'Personal', color: '#D0D8FF'},
  {id: '2', title: 'Work', color: '#FCE7C5'},
  {id: '3', title: 'Relationship', color: '#FFDCDC'},
  {id: '4', title: 'This is the testing category', color: '#E8E3C7'},
];

export const todayNotes: Category[] = [
  {id: '1', title: 'Personal', color: '#D0D8FF'},
  {id: '2', title: 'Work', color: '#FCE7C5'},
  {id: '3', title: 'Relationship', color: '#FFDCDC'},
  {id: '4', title: 'This is the testing category', color: '#E8E3C7'},
];

export interface Note {
  id: string;
  title: string;
  time: string;
  selectedTags: Category[];
}

export const notes: Note[] = [
  {
    id: '1',
    title: 'Meeting Notes',
    time: '2 days ago',
    selectedTags: [{id: '2', title: 'Work', color: '#FCE7C5'}],
  },
  {
    id: '2',
    title: 'Workout Plan',
    time: '3 days ago',
    selectedTags: [{id: '1', title: 'Personal', color: '#D0D8FF'}],
  },
  {
    id: '3',
    title: 'Grocery List',
    time: '5 hours ago',
    selectedTags: [{id: '1', title: 'Personal', color: '#D0D8FF'}],
  },
  {
    id: '4',
    title: 'Project Deadline',
    time: '1 week ago',
    selectedTags: [
      {id: '4', title: 'This is the testing category', color: '#E8E3C7'},
    ],
  },
  {
    id: '5',
    title: 'Book Summary',
    time: '2 weeks ago',
    selectedTags: [
      {id: '4', title: 'This is the testing category', color: '#E8E3C7'},
      {id: '3', title: 'Relationship', color: '#FFDCDC'},
      {id: '3', title: 'Relationship', color: '#FFDCDC'},
    ],
  },
];

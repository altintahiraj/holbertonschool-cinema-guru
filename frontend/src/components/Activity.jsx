import './components.css';

const Activity = ({ activity, user }) => {
  const options = { month: 'long', day: 'numeric', year: 'numeric' };
  const isAdd =
    activity?.activityType === 'favorite' ||
    activity?.activityType === 'watchLater';
  const action = isAdd ? 'added' : 'removed';
  const preposition = isAdd ? 'to' : 'from';
  const list =
    activity?.activityType === 'favorite' ||
    activity?.activityType === 'removeFavorited'
      ? 'favorites'
      : 'watch later';
  const rawDate = activity?.createdAt || activity?.updatedAt;
  const date = rawDate
    ? new Date(rawDate).toLocaleDateString(undefined, options)
    : 'Recently';

  return (
    <li>
      <p>
        <span>{activity?.user?.username || user}</span> {action}{' '}
        <span>{activity?.title?.title || 'a title'}</span> {preposition} {list} -{' '}
        {date}
      </p>
    </li>
  );
};

export default Activity;

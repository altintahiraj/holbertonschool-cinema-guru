import './movies.css';
import SearchBar from '../general/SearchBar.jsx';
import Input from '../general/Input.jsx';
import SelectInput from '../general/SelectInput.jsx';
import Tag from './Tag.jsx';

const GENRES = [
  'Action', 'Drama', 'Comedy', 'Biography',
  'Romance', 'Thriller', 'War', 'History',
  'Sport', 'Sci-Fi', 'Documentary', 'Crime', 'Fantasy',
];

const SORT_OPTIONS = ['latest', 'oldest', 'highestrated', 'lowestrated'];

const Filter = ({
  minYear, setMinYear,
  maxYear, setMaxYear,
  sort, setSort,
  genres, setGenres,
  title, setTitle,
}) => {
  return (
    <div className="filterBar">
      <div className="filterLeft">
        <SearchBar title={title} setTitle={setTitle} />
        <div className="filterInputsRow">
          <div className="filterYearGroup">
            <Input
              label="Min Date:"
              type="number"
              value={minYear}
              setValue={setMinYear}
              inputAttributes={{ min: 1900, max: maxYear }}
            />
          </div>
          <div className="filterYearGroup">
            <Input
              label="Max Date:"
              type="number"
              value={maxYear}
              setValue={setMaxYear}
              inputAttributes={{ min: minYear, max: 2025 }}
            />
          </div>
          <div className="filterSortGroup">
            <SelectInput
              label="Sort:"
              options={SORT_OPTIONS}
              value={sort}
              setValue={setSort}
            />
          </div>
        </div>
      </div>

      <div className="filterRight">
        <ul className="tagList">
          {GENRES.map((genre, index) => (
            <Tag
              key={index}
              genre={genre}
              filter={true}
              genres={genres}
              setGenres={setGenres}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Filter;

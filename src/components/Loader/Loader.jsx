import { Oval } from 'react-loader-spinner';
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../redux/global/selectors.js';
import css from './Loader.module.css';

// Shown in the middle of the screen while async data is loading.
// It follows the global.isLoading flag of the redux store.
export default function Loader({ forced = false }) {
  const isLoading = useSelector(selectIsLoading);

  if (!isLoading && !forced) return null;

  return (
    <div className={css.backdrop} role="status" aria-label="Loading">
      <Oval
        height={80}
        width={80}
        color="#ffffff"
        secondaryColor="#6e78e8"
        strokeWidth={4}
        visible
      />
    </div>
  );
}

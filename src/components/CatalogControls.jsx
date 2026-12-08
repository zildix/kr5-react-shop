import {
  Box,
  FormControl,
  FormControlLabel,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ALL_CATEGORIES, CATEGORIES } from '../data/categories';
import { SORT_OPTIONS } from '../utils/productUtils';

// Элементы управления каталогом. Компонент НЕ хранит состояние:
// значения и обработчики приходят через props от CatalogPage (подъём состояния).
// Все поля controlled: value берётся из состояния, onChange его обновляет.
function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onlyAvailable,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onOnlyAvailableChange
}) {
  return (
    <Box
      component="section"
      aria-label="Управление каталогом"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr auto' },
        gap: 2,
        alignItems: 'center',
        p: 2,
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper'
      }}
    >
      <TextField
        id="catalog-search"
        label="Поиск товара"
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Например, PlayStation"
        fullWidth
        sx={{ gridColumn: { sm: '1 / -1', md: 'auto' } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }
        }}
      />

      <FormControl fullWidth>
        <InputLabel id="category-filter-label">Категория</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          value={selectedCategory}
          label="Категория"
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value={ALL_CATEGORIES}>Все категории</MenuItem>
          {CATEGORIES.map((category) => (
            <MenuItem key={category.value} value={category.value}>
              {category.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          value={sortType}
          label="Сортировка"
          onChange={(event) => onSortChange(event.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControlLabel
        control={
          <Switch
            checked={onlyAvailable}
            onChange={(event) => onOnlyAvailableChange(event.target.checked)}
          />
        }
        label="Только в наличии"
        sx={{ m: 0, whiteSpace: 'nowrap' }}
      />
    </Box>
  );
}

export default CatalogControls;

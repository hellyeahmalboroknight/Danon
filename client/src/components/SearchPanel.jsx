import { useTranslation } from 'react-i18next'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import OutlinedInput from '@mui/material/OutlinedInput'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import SearchIcon from '@mui/icons-material/Search'

export default function SearchPanel({ searchValue, onSearchChange, genreValue, onGenreChange, genreOptions, onClear }) {
    const { t } = useTranslation()

    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 3 }}>
            <TextField
                label={t('searchLabel')}
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1 }} /> }}
                sx={{ flex: 1, minWidth: 240 }}
            />
            <FormControl sx={{ minWidth: 180 }}>
                <InputLabel>{t('genreLabel')}</InputLabel>
                <Select value={genreValue} onChange={(event) => onGenreChange(event.target.value)} label={t('genreLabel')} input={<OutlinedInput label={t('genreLabel')} />}>
                    <MenuItem value="">{t('allGenres')}</MenuItem>
                    {genreOptions.map((genre) => (
                        <MenuItem key={genre} value={genre}>
                            {genre}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <Button variant="outlined" onClick={onClear}>
                {t('clear')}
            </Button>
        </Box>
    )
}
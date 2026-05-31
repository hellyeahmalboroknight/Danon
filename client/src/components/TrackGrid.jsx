import { useTranslation } from 'react-i18next'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'

export default function TrackGrid({ tracks, onSelect }) {
    const { t } = useTranslation()

    return (
        <Grid container spacing={3}>
            {tracks.map((track) => (
                <Grid item xs={12} sm={6} md={4} key={track.id}>
                    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <CardActionArea onClick={() => onSelect(track)}>
                            <CardMedia
                                component="img"
                                height="180"
                                image={track.coverUrl || 'https://via.placeholder.com/640x360.png?text=No+cover'}
                                alt={track.title}
                            />
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    {track.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {track.author}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                                    {track.genre}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                        <CardActions sx={{ mt: 'auto', justifyContent: 'flex-end' }}>
                            <Button size="small" endIcon={<PlayArrowIcon />} onClick={() => onSelect(track)}>
                                {t('play')}
                            </Button>
                        </CardActions>
                    </Card>
                </Grid>
            ))}
        </Grid>
    )
}

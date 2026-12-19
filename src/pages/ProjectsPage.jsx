import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import AddPhotoAlternateOutlined from '@mui/icons-material/AddPhotoAlternateOutlined';
import ProjectCard from '../components/ProjectCard.jsx';
import { addProject, selectProjects } from '../store/portfolioSlice.js';
import { ALLOWED, MAX_UPLOAD, shrinkToDataUrl } from '../utils/image.js';

const emptyForm = { title: '', description: '', tech: '', githubUrl: '', liveUrl: '', image: '' };
const fields = [
  { name: 'title', label: 'Title', testId: 'project-title' },
  { name: 'description', label: 'Description', testId: 'project-description', multiline: true, minRows: 3 },
  { name: 'tech', label: 'Tech, comma separated', testId: 'project-tech', placeholder: 'React, MUI, Redux' },
  { name: 'githubUrl', label: 'GitHub URL', testId: 'project-github' },
  { name: 'liveUrl', label: 'Live URL, optional', testId: 'project-live' },
];

export default function ProjectsPage() {
  const dispatch = useDispatch();
  const projects = useSelector(selectProjects);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [imageError, setImageError] = useState('');
  const [uploading, setUploading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSuccess('');
    const found = {};
    const tech = form.tech.split(',').map((part) => part.trim()).filter(Boolean);
    if (!form.title.trim()) found.title = 'Title is required';
    if (!form.description.trim()) found.description = 'Description is required';
    if (!tech.length) found.tech = 'Add at least one technology';
    for (const name of ['githubUrl', 'liveUrl']) {
      if (form[name].trim() && !/^https?:\/\//.test(form[name].trim())) {
        found[name] = 'Enter a full URL starting with https://';
      }
    }
    setErrors(found);
    if (Object.keys(found).length || uploading) return;

    const title = form.title.trim();
    dispatch(addProject({
      title,
      description: form.description.trim(),
      tech,
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      image: form.image,
    }));
    setForm(emptyForm);
    setImageError('');
    setSuccess(`Added “${title}” to your portfolio.`);
  }

  async function handleImage(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImageError('');
    setSuccess('');
    if (!ALLOWED.includes(file.type)) {
      setImageError('Choose a JPG, PNG, WEBP or GIF image');
      return;
    }
    if (file.size > MAX_UPLOAD) {
      setImageError('That image is larger than 10 MB');
      return;
    }
    setUploading(true);
    try {
      const image = await shrinkToDataUrl(file);
      setForm((current) => ({ ...current, image }));
    } catch (error) {
      setImageError(error.message || 'Could not read that image');
    } finally {
      setUploading(false);
    }
  }

  return (
    <Box sx={{ p: { xs: 2.5, md: 5 }, maxWidth: 1600, mx: 'auto' }}>
      <Typography color="primary" sx={{ fontWeight: 700, letterSpacing: 2, fontSize: 13, textTransform: 'uppercase' }}>Portfolio manager</Typography>
      <Typography component="h1" variant="h4" sx={{ mt: 1 }}>Projects</Typography>
      <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>Add something you've built. Your portfolio updates as soon as you save.</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(300px, 0.85fr) minmax(0, 1.4fr)' }, gap: 4, alignItems: 'start' }}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent component="form" noValidate onSubmit={handleSubmit} data-testid="project-form" sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography component="h2" variant="h6">Add a project</Typography>
              {fields.map(({ name, testId, ...props }) => (
                <TextField
                  key={name}
                  {...props}
                  fullWidth
                  value={form[name]}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, [name]: event.target.value }));
                    setSuccess('');
                  }}
                  error={Boolean(errors[name])}
                  helperText={errors[name] || ' '}
                  slotProps={{ htmlInput: { 'data-testid': testId } }}
                />
              ))}
              {form.image ? (
                <Box>
                  <Box component="img" src={form.image} alt="Project image preview" data-testid="project-image-preview" sx={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 2 }} />
                  <Button type="button" color="error" data-testid="remove-image" onClick={() => setForm((current) => ({ ...current, image: '' }))}>Remove image</Button>
                </Box>
              ) : (
                <Button component="label" variant="outlined" disabled={uploading} startIcon={<AddPhotoAlternateOutlined />}>
                  {uploading ? 'Preparing image…' : 'Add picture, optional'}
                  <input hidden type="file" accept="image/*" data-testid="project-image" disabled={uploading} onChange={handleImage} />
                </Button>
              )}
              <Typography variant="caption" color="text.secondary">JPG, PNG, WEBP or GIF, up to 10 MB.</Typography>
              {imageError && <Alert severity="error">{imageError}</Alert>}
              <Button variant="contained" type="submit" data-testid="add-project" disabled={uploading}>Add project</Button>
              {success && <Alert severity="success" data-testid="form-success">{success}</Alert>}
            </Stack>
          </CardContent>
        </Card>
        <Box sx={{ minWidth: 0 }}>
          <Typography component="h2" variant="h6" data-testid="project-count" sx={{ mb: 2 }}>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</Typography>
          {!projects.length && <Typography color="text.secondary">Your first project belongs here.</Typography>}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 3 }}>
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

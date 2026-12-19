import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import EducationTimeline from '../components/EducationTimeline.jsx';
import { addEducation, selectEducation } from '../store/portfolioSlice.js';

const emptyForm = { degree: '', institute: '', startYear: '', endYear: '', score: '' };
const fields = [
  { name: 'degree', label: 'Degree', testId: 'education-degree' },
  { name: 'institute', label: 'Institute', testId: 'education-institute' },
  { name: 'startYear', label: 'Start year', testId: 'education-start' },
  { name: 'endYear', label: 'End year, optional', testId: 'education-end' },
  { name: 'score', label: 'Score, optional', testId: 'education-score', placeholder: 'CGPA or percentage' },
];

export default function EducationPage() {
  const dispatch = useDispatch();
  const education = useSelector(selectEducation);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setSuccess('');
    const found = {};
    const start = form.startYear.trim();
    const end = form.endYear.trim();
    if (!form.degree.trim()) found.degree = 'Degree is required';
    if (!form.institute.trim()) found.institute = 'Institute is required';
    if (!/^\d{4}$/.test(start)) found.startYear = 'Enter a 4-digit year';
    if (end && !/^\d{4}$/.test(end)) found.endYear = 'Enter a 4-digit year';
    if (!found.startYear && !found.endYear && end && Number(end) < Number(start)) {
      found.endYear = 'End year cannot be before start year';
    }
    setErrors(found);
    if (Object.keys(found).length) return;

    const degree = form.degree.trim();
    dispatch(addEducation({
      degree,
      institute: form.institute.trim(),
      startYear: Number(start),
      endYear: end ? Number(end) : null,
      score: form.score.trim(),
    }));
    setForm(emptyForm);
    setSuccess(`Added “${degree}” to your academic history.`);
  }

  return (
    <Box sx={{ p: { xs: 2.5, md: 5 }, maxWidth: 1400, mx: 'auto' }}>
      <Typography color="primary" sx={{ fontWeight: 700, letterSpacing: 2, fontSize: 13, textTransform: 'uppercase' }}>Portfolio manager</Typography>
      <Typography component="h1" variant="h4" sx={{ mt: 1 }}>Academic History</Typography>
      <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>Keep your qualifications together, from your latest studies to where you started.</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' }, gap: 4, alignItems: 'start' }}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent component="form" noValidate onSubmit={handleSubmit} data-testid="education-form" sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography component="h2" variant="h6">Add a qualification</Typography>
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
                  helperText={errors[name] || (name === 'endYear' ? 'Leave blank for Present.' : ' ')}
                  slotProps={{ htmlInput: { 'data-testid': testId, ...(['startYear', 'endYear'].includes(name) ? { inputMode: 'numeric' } : {}) } }}
                />
              ))}
              <Button variant="contained" type="submit" data-testid="add-education">Add qualification</Button>
              {success && <Alert severity="success" data-testid="form-success">{success}</Alert>}
            </Stack>
          </CardContent>
        </Card>
        <Box sx={{ minWidth: 0 }}>
          <Typography component="h2" variant="h6" data-testid="education-count" sx={{ mb: 3 }}>{education.length} {education.length === 1 ? 'qualification' : 'qualifications'}</Typography>
          <EducationTimeline education={education} />
        </Box>
      </Box>
    </Box>
  );
}

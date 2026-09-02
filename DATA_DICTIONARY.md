# Diccionario de datos

## Sesión y perfil

- `session_id`, `participant_id`, `random_seed`, `counterbalance_group`, `sequence`.
- `age`, `native_language`, `age_first_exposure`, `age_frequent_use`.
- `english_comprehension`, `english_reading`, `english_speaking`, `english_writing`.
- `english_use_percent`, `language_dominance`, `immersion_years`, `contexts`.
- `immersion_years`: años de inmersión en contexto anglófono; admite fracciones (0.5 = seis meses), entre cero y la edad del participante.
- Compatibilidad: los registros anteriores a 0.1.1 conservan `immersion_months` en meses. No se migran ni se renombran automáticamente. Para un análisis conjunto, convertir explícitamente esos valores a años dividiendo entre 12. El respaldo JSON conserva los campos originales.
- `mood_valence`, `mood_arousal`, `status`, `started_at`, `completed_at`.

## Ensayo

- `stimulus_id`, `set`, `category`, `valence_band`.
- `stimulus_language`, `stimulus_text`, `word_count`, `translation_status`.
- `block`, `trial_in_block`, `trial_id`, `counterbalance_group`.
- `reading_time_ms`, `reading_time_valid`.
- `arousal_rating`, `arousal_rt_ms`.
- `valence_rating`, `valence_rt_ms`.
- `comprehension_probe`, `comprehension_rating`.
- `window_focus`, `timestamp`.

## Evaluaciones y eventos

- `language_profile`: perfil bilingüe y estado de ánimo basal.
- `post`: comprensión global, fatiga, sospecha y comentarios.
- `focus_lost`, `visibility_change`, `experiment_started`, `experiment_completed`.

# Stand-in narration with the voice built into Windows. Edit the lines, run this, then run make_audio.py
param([string]$Out)
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$lines = @('Every morning,', 'read the mail,', 'sort it out,', 'then do it all again.', 'Using code mode,', 'we transform routines into repeatable scripts.', 'Routines now run twice as fast', 'and use thirty percent fewer tokens on complex tasks.')
$s.Rate = 1
for ($i = 0; $i -lt $lines.Count; $i++) { $s.SetOutputToWaveFile((Join-Path $Out "v$i.wav")); $s.Speak($lines[$i]) }
$s.Dispose()

Page videos (H.264 + AAC, moov at front so playback starts before the download ends).

demo.mp4                       Dance Design Studio demo (remuxed, not re-encoded)
charleston_double.mp4  charleston_hip_sway.mp4  charleston_jazz_square.mp4  charleston_skating_step.mp4
hip_hop_biz_markie.mp4  hip_hop_body_roll_up.mp4  hip_hop_crisscross.mp4  hip_hop_gucci.mp4
krump_chest_hit.mp4  krump_leg_swing_slow.mp4  locking_uncle_sams_points.mp4  popping_robot.mp4

The example clips were re-encoded from MPEG-4 Part 2, which browsers do not play:
ffmpeg -i IN.mp4 -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a copy -movflags +faststart OUT.mp4
GitHub rejects files over 100 MB.

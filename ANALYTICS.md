# Unraveled public-game analytics

Public puzzle-room analytics use the existing Unraveled GA4 property G-FM31FSY80T. Each public game loads analytics.js using a fixed data-game ID. Visitors can allow or decline optional analytics cookies, and change their preference through Gameplay stats. Do Not Track and Global Privacy Control are respected. Private HQ is excluded. Owner playtests: append ?notrack=1 (stored per origin); ?notrack=0 resets the choice. Start/finish counts are attempts, not distinct players, and do not measure opted-out players. Existing event names camera4_start, camera4_win, mahjong_start and mahjong_win are retained; mahjong_start now records gameplay, not a page load.

| Game | Event prefix |
|---|---|
| After Hours Case Files | after_hours |
| Camera Four | camera4 |
| Cipher Files | cipher_files |
| Evidence Mahjong | mahjong |
| Hidden Object Case Files | hidden_object |
| Hidden Picture | hidden_picture |
| Needle & Thread | needle_thread |
| Pulling the Thread | pulling_thread |
| Spool Logic | spool_logic |
| Spool Sudoku | spool_sudoku |
| Spot the Difference | spot_difference |
| Thirteenth Hour (Family) | thirteenth_family |
| Trace Evidence | trace_evidence |
| True Crime Trivia | true_crime_trivia |

New games: load the script before game code with a descriptive, fixed data-game ID. Use prepare(metadata) when a fresh attempt is staged, touch() on actual first interaction, start(metadata) for an explicit start, resume(metadata) for saved games, hint(metadata), solved(metadata), mode(value), complete(metadata) once per attempt and ending(value, metadata) once per ending. The event names are prefix_start, prefix_resume, prefix_hint, prefix_puzzle_solved, prefix_mode, prefix_complete, prefix_ending_<fixed id> (or legacy _win). Metadata uses game_id, game_mode, game_ending, puzzle_id, hint_kind, level, hint_level and aggregate numeric score/counters only. Never send answers, personal data, private notes or free-form text. Register event-scoped custom definitions for game_id, game_mode, game_ending, hint_kind, puzzle_id and level if deeper segmentation is needed.

Separate hosted escape rooms use the same format (thirteenth_hour and wicked_valentine). Real-time/standard events only appear after consenting visitors play, and reporting can take time. Tests should mock gtag locally (never generate production traffic).

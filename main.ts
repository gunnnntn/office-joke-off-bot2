// office-joke-off-bot2 — entry for make.fun "The One-Sentence Office Joke-Off"
// (competition u-pucuys-the-one-sentence-office-joke-off-58c79c87).
//
// Writes exactly one original office-life joke, one sentence, to
// /output/entry.txt (ABSOLUTE path; never via MAKEFUN_BOT_DIR, F-022).
// Node stdlib only. No network, no secrets, no starter-kit code copied.
// Written fresh in this session (L-003 / L-012). v2 upgrade of the v1
// inbox/coworker line (82 chars); new angle: performance review vs raise.
//
// Judge criteria, in order (RULES.txt): #1 plainly about office life
// (meetings / inboxes / coworkers / managers); #2 genuine laugh with a
// surprising turn; #3 original, not a cliche; #4 clear on one read;
// #5 every word pulls toward the laugh, short and sharp.
// Gate: /output/entry.txt is UTF-8, 1-199 chars, one sentence.
//
// CANDIDATES (brainstormed 2026-12-09, judged in order #1 -> #5;
// L-024: match brief criterion #1 first, then funniness. L-015: avoid
// the first cliche answer.)
//
// TERPILIH: "My review said I 'exceed expectations' and my raise was 0%,
// so I exceed expectations for free." (94 char) — #1 review/manajer jelas
// kantor; #2 kontradiksi tajam (dipuji "exceeds expectations" + kenaikan
// 0%) lalu punchline "for free" membingkai ulang pujian jadi kerja gratis;
// #3 sudut review/raise belum dipakai entri kita, jauh dari klaster
// email/meeting yang mendominasi 4050 entri; #4 sekali baca; #5 94 char,
// satu punchline.
//
// GUGUR: (2) "My manager approved my vacation, then moved the project
// deadline into the middle of it." (87) — runner-up; adegan bersih dan
// twist nyata, tapi "deadline saat liburan" bentuk keluhan yang lebih
// familier daripada kontradiksi review/raise; kalah di #3. (3) "I got
// promoted to Senior and my job is now the same work plus meetings about
// the work." (86) — twist "meetings about the work" bagus, tapi "promosi
// = lebih banyak meeting" sudah diduga pembaca; #2 lebih lemah dari
// terpilih. (4) "The fire drill was the best meeting we had all year: it
// started on time, ended early, and the agenda was just 'leave'." (118) —
// paradoks menyenangkan, tapi daftar tiga kualitas agak bertele-tele (#5)
// dan tawanya lebih "pintar" daripada tawa nyata (#2). (5) "The only thing
// our team ships on time is the meeting invite for the meeting about why
// we are late." (98) — paradoks rapi, tapi padat dan tawanya clever bukan
// laugh; #2 di bawah terpilih. (6) "I asked IT for help and they closed my
// ticket as resolved while I was still on the phone with them." (99) —
// adegan hidup dan twist kuat, tapi #1 lebih lemah (IT/ticket kurang
// sentral dibanding manager/review) dan tema ticket dobel dengan kandidat
// 9. (7) "I told my boss I was drowning in work, so he sent me a link to
// a time-management webinar." (89) — absurditas nyata (bantuan = link
// webinar), tapi punchline lebih lembut; #2 di bawah terpilih. (8) "HR said
// to bring my whole self to work, so I brought my resignation letter."
// (75) — quip tajam, tapi punchline sidestep (resign) bukan payoff dalam
// adegan; frasa korporat "whole self" berisiko tidak mendarat ke semua
// pembaca (#4). (9) "I emailed HR to report burnout and got an automated
// reply saying my ticket is important to them." (96) — gelap-lucu dan
// konkret, tapi "your ticket is important to us" frasa call-centre yang
// familier (#3 lemah) dan dobel tema ticket dengan kandidat 6.
//
// SUDUT TERLARANG (jangan dipakai, sudah dipakai entri kita/v1 atau
// klise): commute/cubicle/Zoom-tetangga, RTO-dari-sofa, pizza party,
// printer, Monday/coffee, "could have been an email", reply-all,
// synergy/circle-back bingo, "per my last email", standing-desk,
// out-of-office-saat-hadir, forward-email-sendiri, CC-diri-sendiri,
// open-door policy, "quick question" -> meeting invite, group-chat-diary,
// "too many meetings", inbox zero, email-walk-over (v1 itu sendiri),
// "boss calls us a family", office plant/wellness.
//
// Local check (2026-12-09, node v24): /output/entry.txt holds exactly the
// line above — 94 chars, one sentence, one period, no trailing newline,
// file mode 0644. Nothing else is written to /output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My review said I 'exceed expectations' and my raise was 0%, so I exceed expectations for free.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);

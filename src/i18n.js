/**
 * Bilingual Localization Module (Vietnamese / English) for "Dư Âm Lúc 17:42" / "Echoes at 17:42"
 * Keeps story logic in story.js while providing natural English translations for UI,
 * locations, endings, and every narrative node/choice.
 */
(function (global) {
  const VNI18n = {
    ui: {
      vi: {
        pageTitle: 'Dư Âm Lúc 17:42 — Visual Novel',
        titleBadge: 'Câu Lạc Bộ Văn Học • 17:42',
        titleLine1: 'Dư Âm',
        titleLine2: 'Lúc 17:42',
        titleSubtitle:
          'Một câu chuyện tình cảm học đường dịu dàng... nơi ranh giới giữa sự quan tâm và nỗi ám ảnh dần trở nên mong manh.',
        btnNewGame: 'Bắt Đầu Mới',
        btnNewGameHint: 'Mới',
        btnContinue: 'Tiếp Tục',
        btnContinueHint: 'Tự động lưu',
        btnLoad: 'Tải Tiến Trình',
        btnLoadHint: '6 Ô Lưu',
        btnEndings: 'Bộ Sưu Tập Kết Thúc',
        btnSettings: 'Cài Đặt & Âm Thanh',
        btnSettingsHint: 'Tùy chỉnh',
        titleFooter: 'Space / Nhấp chuột: Đọc tiếp  •  H: Ẩn khung thoại',
        defaultChoicePrompt: 'Bạn sẽ trả lời thế nào?',
        btnLog: 'Lịch sử',
        btnSkip: 'Tua nhanh',
        btnAuto: 'Tự động',
        btnSaveLoad: 'Lưu / Tải',
        btnMuteOn: 'Âm thanh: Bật',
        btnMuteOff: 'Âm thanh: Tắt',
        btnConfig: 'Cài đặt',
        btnMenu: 'Menu',
        btnReplay: 'Chơi Lại Từ Đầu',
        btnViewGallery: 'Xem Bộ Sưu Tập',
        btnBackMenu: 'Về Menu Chính',
        saveModalTitleGame: 'Lưu & Tải Tiến Trình',
        saveModalTitleLoad: 'Chọn Ô Để Tiếp Tục',
        autoSaveLabel: 'Tự động lưu',
        slotLabel: 'Ô lưu',
        slotEmpty: 'Trống',
        slotEmptyPreview: 'Chưa có dữ liệu lưu tại ô này.',
        btnSaveHere: 'Lưu vào đây',
        btnLoadSlot: 'Tải',
        historyModalTitle: 'Nhật Ký Hội Thoại',
        historyEmpty: 'Chưa có dòng hội thoại nào.',
        narratorLabel: 'Dẫn truyện',
        choiceLogLabel: 'Lựa chọn của bạn',
        endingsModalTitle: 'Bộ Sưu Tập Kết Thúc (3 Nhánh)',
        endingLockedTitle: '??? (Chưa mở khóa)',
        endingLockedBadge: 'Bị khóa',
        endingHintPrefix: 'Gợi ý mở khóa: ',
        settingsModalTitle: 'Cài Đặt Trải Nghiệm',
        settingLangLabel: 'Ngôn ngữ / Language',
        settingLangDesc: 'Chuyển đổi giữa Tiếng Việt và English',
        settingSpeedLabel: 'Tốc độ hiện chữ',
        settingSpeedDesc: 'Điều chỉnh nhịp độ xuất hiện hội thoại',
        settingBgmLabel: 'Âm lượng nhạc nền',
        settingBgmDesc: 'Nhạc piano nhẹ nhàng & không khí phòng học',
        settingSfxLabel: 'Âm lượng hiệu ứng',
        settingSfxDesc: 'Âm thanh lật giấy, tin nhắn, tiếng tích tắc đồng hồ',
        settingResetLabel: 'Xóa toàn bộ dữ liệu lưu',
        settingResetDesc: 'Đặt lại các ô lưu và bộ sưu tập kết thúc',
        btnResetData: 'Đặt lại dữ liệu',
        toastSavedAuto: 'Đã lưu vào ô Tự động!',
        toastSavedSlot: (k) => `Đã lưu vào ô ${k}!`,
        toastSaveFail: 'Không thể lưu dữ liệu trên trình duyệt này.',
        toastLoaded: 'Đã tải tiến trình thành công.',
        toastReset: 'Đã xóa toàn bộ dữ liệu lưu và kết thúc.',
        statsLabel: (aff, aw) => `Thiện cảm: ${aff}  •  Nhận thức tâm lý: ${aw}`,
        chalkboard: 'CÂU LẠC BỘ VĂN HỌC',
        teaMap: {
          'trà đào': 'trà đào',
          'trà hoa cúc': 'trà hoa cúc'
        },
        speakers: {
          'Thùy Linh': 'Thùy Linh',
          Minh: 'Minh'
        },
        locations: {
          'Phòng Câu Lạc Bộ Văn Học': 'Phòng Câu Lạc Bộ Văn Học',
          'Hành Lang Tầng Hai': 'Hành Lang Tầng Hai',
          'Cổng Trường • Sáng Hôm Sau': 'Cổng Trường • Sáng Hôm Sau',
          'Hành Lang • 17:43': 'Hành Lang • 17:43',
          'Bến Xe Buýt Cổng Trường': 'Bến Xe Buýt Cổng Trường'
        }
      },
      en: {
        pageTitle: 'Echoes at 17:42 — Visual Novel',
        titleBadge: 'Literature Club • 17:42',
        titleLine1: 'Echoes',
        titleLine2: 'at 17:42',
        titleSubtitle:
          'A tender high-school romance... where the line between gentle care and quiet obsession slowly grows thin.',
        btnNewGame: 'New Game',
        btnNewGameHint: 'Start',
        btnContinue: 'Continue',
        btnContinueHint: 'Auto Save',
        btnLoad: 'Load Game',
        btnLoadHint: '6 Slots',
        btnEndings: 'Endings Gallery',
        btnSettings: 'Settings & Audio',
        btnSettingsHint: 'Config',
        titleFooter: 'Space / Click: Advance  •  H: Hide dialogue',
        defaultChoicePrompt: 'How will you respond?',
        btnLog: 'History',
        btnSkip: 'Skip',
        btnAuto: 'Auto',
        btnSaveLoad: 'Save / Load',
        btnMuteOn: 'Audio: On',
        btnMuteOff: 'Audio: Off',
        btnConfig: 'Settings',
        btnMenu: 'Menu',
        btnReplay: 'Play Again',
        btnViewGallery: 'View Gallery',
        btnBackMenu: 'Main Menu',
        saveModalTitleGame: 'Save & Load Progress',
        saveModalTitleLoad: 'Select a Save Slot',
        autoSaveLabel: 'Auto Save',
        slotLabel: 'Slot',
        slotEmpty: 'Empty',
        slotEmptyPreview: 'No save data in this slot yet.',
        btnSaveHere: 'Save Here',
        btnLoadSlot: 'Load',
        historyModalTitle: 'Dialogue History',
        historyEmpty: 'No dialogue lines yet.',
        narratorLabel: 'Narrator',
        choiceLogLabel: 'Your Choice',
        endingsModalTitle: 'Endings Gallery (3 Routes)',
        endingLockedTitle: '??? (Locked)',
        endingLockedBadge: 'Locked',
        endingHintPrefix: 'Unlock hint: ',
        settingsModalTitle: 'Experience Settings',
        settingLangLabel: 'Language / Ngôn ngữ',
        settingLangDesc: 'Switch between English and Vietnamese',
        settingSpeedLabel: 'Text speed',
        settingSpeedDesc: 'Adjust how quickly dialogue appears',
        settingBgmLabel: 'Music volume',
        settingBgmDesc: 'Soft piano soundtrack and clubroom ambience',
        settingSfxLabel: 'Effects volume',
        settingSfxDesc: 'Page turns, phone vibrations, and clock ticks',
        settingResetLabel: 'Reset all saved data',
        settingResetDesc: 'Clear all save slots and unlocked endings',
        btnResetData: 'Reset Data',
        toastSavedAuto: 'Saved to Auto Save!',
        toastSavedSlot: (k) => `Saved to Slot ${k}!`,
        toastSaveFail: 'Could not save data in this browser.',
        toastLoaded: 'Progress loaded successfully.',
        toastReset: 'All save data and endings have been cleared.',
        statsLabel: (aff, aw) => `Affection: ${aff}  •  Awareness: ${aw}`,
        chalkboard: 'LITERATURE CLUB',
        teaMap: {
          'trà đào': 'peach tea',
          'trà hoa cúc': 'chamomile tea'
        },
        speakers: {
          'Thùy Linh': 'Thuy Linh',
          Minh: 'Minh'
        },
        locations: {
          'Phòng Câu Lạc Bộ Văn Học': 'Literature Clubroom',
          'Hành Lang Tầng Hai': 'Second-Floor Hallway',
          'Cổng Trường • Sáng Hôm Sau': 'School Gate • Next Morning',
          'Hành Lang • 17:43': 'Hallway • 17:43',
          'Bến Xe Buýt Cổng Trường': 'School Gate Bus Stop'
        }
      }
    },

    endings: {
      en: {
        open_door: {
          badge: 'TRUE ENDING • DAWN',
          title: 'The Open Door',
          galleryText:
            'You gently but firmly refused the cage disguised as affection, helping Thuy Linh face her fear of abandonment so you could both step back out into the world.',
          summary:
            'The clubroom key is laid back down upon the wooden desk. No one vanished, and there were no miracles—only two young people finally willing to look honestly at each other’s fears and step forward into the morning sun.',
          hint: 'Stay warm toward Thuy Linh, but do not ignore the quiet warnings about your phone, the notebook, and your old friends.'
        },
        just_us_two: {
          badge: 'PSYCHOLOGICAL ENDING • COMPLICIT',
          title: 'Just the Two of Us',
          galleryText:
            'You chose to power off your phone and believe in the calm haven Thuy Linh built. The afternoon sunlight returned as if nothing had cracked—only now your world ends at that closed door.',
          summary:
            'Golden afternoon light pours brightly across the wooden desk again. The soft piano plays on evenly like an embrace that never loosens. Thuy Linh smiles and rests her head on your shoulder: “Starting tomorrow, you don’t need to notice anyone but me.”',
          hint: 'At the 17:42 climax, accept Thuy Linh’s arrangement and choose to stay behind with her.'
        },
        unread_message: {
          badge: 'UNCANNY ENDING • SILENT OBSESSION',
          title: 'Message at 17:45',
          galleryText:
            'You walked coldly out of the clubroom without looking back. Yet the moment you reconnected outside the school gate, you realized Thuy Linh was still watching closer than you thought.',
          summary:
            'At the bus stop, you hurry to switch off Airplane Mode. A flood of worried texts from An pours in—and two seconds later, a new message from Thuy Linh lights up the screen: “Get home safely. I already know which bus you take.”',
          hint: 'Keep your skeptical distance and unlock the door to walk out on your own when confronting Thuy Linh.'
        }
      }
    },

    nodes: {
      en: {
        prologue_1: {
          steps: [
            'Late afternoon sunlight pours through the tall windows of the Literature Clubroom, brushing pale gold streaks across the rows of wooden desks.',
            '*I only stopped by to grab my unfinished manuscript before the holiday break. I assumed the clubroom would already be locked by this hour.*',
            'Oh, Minh, you made it! What a relief—I thought you went out with your friends from the next class and wouldn’t drop by today.',
            'Hey, Linh. Did everyone else head home already? Why are you here by yourself?',
            'Mm… the others messaged to say they had exam prep to finish. I stayed to tidy up the bookshelves and brew a warm pot of tea for you.',
            '*On the front desk sit two white porcelain cups beside a cream-colored notebook. Sunlight catches her soft chestnut hair and pink ribbon, making her look disarmingly gentle.*',
            'Have a seat, Minh. Which cup would you like first today?'
          ],
          choicePrompt: 'Which tea will you choose?',
          choices: [
            '“I’ll take the peach tea—it smells wonderful.”',
            '“Chamomile sounds nice. It’s so calming right after school.”',
            '“Wait, how did you know I’d come by and pour two cups already?”'
          ]
        },

        act1_tea_peach: {
          steps: [
            'Hehe, I knew I guessed right. Last week you mentioned liking the peach tea from the corner shop, so I brought some in to brew for you today.',
            'You really remembered that? I only mentioned it once in passing.'
          ]
        },

        act1_tea_chamomile: {
          steps: [
            'Yeah, you’ve looked a little tired lately from staying up late writing. A warm cup of chamomile should help take the edge off.',
            '*Her thoughtfulness makes the whole room feel quieter and warmer than usual.*'
          ]
        },

        act1_tea_curious: {
          steps: [
            'Oh… don’t you always stop by the clubroom after five on Fridays before heading to the bus stop?',
            'I just keep track of our members’ schedules, that’s all. Drink up before it cools—it’s the peach tea you like.',
            '*Right… I do usually come by on Fridays. Still, why does it feel unsettling that she remembers my routine down to the minute?*'
          ]
        },

        act1_conversation: {
          steps: [
            'Hey, Minh—would you read the short poem I wrote on the first page of this notebook? I really only want your honest thoughts.',
            'Sure. Let me take a look…',
            '*Her handwriting is neat and rounded, almost unnaturally precise. The poem describes an afternoon shared by just two people beside a sunlit window.*',
            '*Yet the final line is written slightly smaller than the rest:* “If the world outside the hallway gets too loud, simply closing the door is enough.”'
          ],
          choicePrompt: 'What do you say about Linh’s poem?',
          choices: [
            '“It feels so gentle. Reading it makes me want to stay here a little longer.”',
            '“It’s lovely, though the last line feels a bit lonely… do you get tired of being around people?”',
            '“By the way, Linh, why haven’t An and the others been coming to the club lately?”'
          ]
        },

        act1_praise_warm: {
          steps: [
            'Really…? Hearing you say that makes me feel so much lighter. As long as you like it, Minh, I’m happy.'
          ]
        },

        act1_praise_deep: {
          steps: [
            '…You’re really perceptive, Minh. Sometimes it feels like people out there make a lot of easy promises, yet leave without a second thought.',
            'So if there’s a place where you can hold on to what matters… isn’t that better?'
          ]
        },

        act1_ask_friends: {
          steps: [
            'Oh… An told me they’ve been busy with a new study group lately. The others said the club’s writing style didn’t fit them anymore.',
            'That’s okay, though, Minh. Fewer people just means it’s quieter, so I can take better care of our reading afternoons.'
          ]
        },

        act2_subtle_cracks: {
          steps: [
            'Outside the windows, the sunlight deepens to warm amber. I glance at my phone on the corner of the desk to check if An texted about tonight’s study group.',
            '…Huh? The screen is dark. When I press the power button, a small icon glows at the top: [[emphasis:Airplane Mode is on]].',
            'That’s strange. I was still getting notifications when I walked in here. How did Airplane Mode turn itself on?',
            'Oh—while you stepped out to rinse the teacups, your phone kept buzzing against the wood and breaking the quiet mood.',
            'They were just noisy hangout texts from An, so I turned off your signals to help you relax. You’re not mad at me, are you?',
            '*She says it in the exact same sweet voice and warm smile she used when offering me tea. Not a trace of guilt or hesitation—as if crossing that line were completely normal.*',
            'Oh, and An also asked whether you’re catching the 5:45 bus tonight. I figured you shouldn’t worry about petty little things like that.',
            '*Wait a second… my lock screen doesn’t show full message previews. How could Linh possibly know An asked about the 17:45 bus?*'
          ]
        },

        act2_corridor: {
          steps: [
            'I make an excuse to step into the hallway for a minute. Suddenly, the warmth inside the clubroom feels strangely heavy against my chest.',
            'The corridor is completely quiet after dismissal. I pause by the noticeboard near the stairs—the Literature Club member roster is still pinned there.',
            'Yet four names have been neatly crossed out in red ink, with a tiny note in Linh’s unmistakable rounded handwriting: *“Not a good fit.”*',
            'I switch Airplane Mode off. Seconds later, my phone vibrates steadily—over a dozen missed texts from An over the past two days flood in at once:',
            '[[pause:“Minh, did you block us or change your password?”]]\n[[pause:“Linh told everyone you wanted to leave our group and spend club time just with her…”]]',
            '*Scattered moments snap coldly into place. Nobody drifted away from the club on their own… they were quietly pushed out one by one.*',
            'When I return to the doorway, the sunlight has drained into a pale gray evening. Linh sits calmly at the desk with her notebook lying open before her.'
          ],
          choicePrompt: 'Now that you see behind her gentleness, what do you do?',
          choices: [
            'Confront Linh directly about An’s messages and the crossed-out roster.',
            'Step closer and read the open pages of her notebook before speaking.',
            'Sit across from her and quietly ask what she’s truly afraid of.'
          ]
        },

        act2_confront_direct: {
          steps: [
            '“Linh. You know my phone passcode, don’t you? And what did you tell An about me not wanting to see my friends anymore?”',
            '…You turned your signal back on, Minh?',
            'I only handled the hard part you didn’t want to say out loud. You’re too polite to refuse them—even though you told me you feel safest right here with me.'
          ]
        },

        act2_read_notebook: {
          steps: [
            'I step beside the desk before she can close it. The pages are divided into neat columns like a carefully rehearsed schedule.',
            '“17:15 — Minh prefers sitting near the window. Brew {{teaChoice}} so he opens up easily.”\n“17:30 — Silence phone notifications if An texts.”',
            '[[pause:So you read it…]] Don’t look at me like that, Minh. If I don’t take careful notes like this, how else could I understand you better than everyone else out there?'
          ]
        },

        act2_empathy_probe: {
          steps: [
            '“Linh… turning off my phone and telling everyone to leave—you’re afraid that if I step back out there, I’ll forget about you, aren’t you?”',
            '…',
            'You’re sharper than I gave you credit for, Minh. Still, knowing doesn’t change anything, does it? Can you promise me that if you walk out today, you’ll still look at me the same way tomorrow?'
          ]
        },

        act3_climax: {
          steps: [
            'The wall clock ticks to 17:42. Outside, the final bus leaves in three minutes.',
            'Linh doesn’t shout or lose her composure. Instead, she takes one quiet step closer and lays the clubroom key calmly beside the teacup.',
            'Listen to me just once more, Minh. Outside this room, people only remember you when they need a favor or idle chatter to pass the time.',
            'I’m the only one who remembers every line you write, the exact tea you love, and gladly clears away every distraction so you can be at peace.',
            'You don’t need to go anywhere. Just set your phone on the desk and stay here with me… I promise I’ll never hurt you.',
            '*In the stillness where every tick of the clock echoes clearly, her offer sounds impossibly tender—and quietly suffocating.*'
          ],
          choicePrompt: 'At 17:42, what is your decision?',
          choices: [
            'Place a hand on Linh’s shoulder—refuse her control, yet promise to meet her tomorrow as equals.',
            'Calmly state your boundaries and ask Linh to give you back your freedom.',
            '“Yeah… it’s too exhausting out there. I’m not catching that bus today.”',
            'Grab your bag, pick up the key, unlock the door, and walk straight out.'
          ]
        },

        branch_true_ending: {
          steps: [
            '“Listen to me, Linh. I genuinely care about your kindness. But loving someone doesn’t mean locking them inside a room meant only for two.”',
            '“Deleting my friends’ messages isn’t protecting me… it’s letting your fear of losing me erase your trust in me.”',
            '…Minh…',
            'I… I was just terrified that if I didn’t hold on tightly enough, you’d walk away like everyone else did without warning.',
            '“I’m not going to disappear. But starting tomorrow, both of us have to step outside and face everyone honestly, okay?”',
            '…Thank you for not hating me, Minh. The morning light is really nice today. I… I already texted An to apologize.',
            '*Beneath the cherry blossoms at the school gate, Linh’s smile finally holds no forced stillness—just genuine warmth, just like the day we first met.*'
          ]
        },

        branch_psych_ending: {
          steps: [
            'I look down at my phone lighting up with messages from my friends… and slowly hold down the power button until the screen goes black.',
            '“You’re right, Linh. It’s too noisy out there. I’ll stay here with you today.”',
            'Wonderful. I knew you understood my heart better than anyone else, Minh.',
            '*The afternoon light warms the room again, almost unnaturally bright. Yet when I glance toward the door—I hear the soft click of Linh turning the lock from the inside.*',
            '[[pause:From now on, Minh’s world only needs me, okay? I promise I won’t let anyone else step inside and disturb us again.]]'
          ]
        },

        branch_escape_ending: {
          steps: [
            '“I’m sorry, Linh, but this has gone too far. I have to leave right now.”',
            '…I see. So you’re still choosing to walk away, Minh?',
            'I grab my bag, take the key from the desk, and hurry down the hallway. Behind me, Linh doesn’t chase after me—she simply stands still and watches.',
            'Reaching the bus stop as dusk settles, I breathe out and unlock my phone. An’s texts rush in—and then my screen buzzes once more.',
            'A brand-new message from **Thuy Linh**:\n[[emphasis:“You left your jacket on the chair. Don’t worry—I already know when bus #08 reaches your neighborhood. I’ll bring it by tomorrow.”]]'
          ]
        }
      }
    }
  };

  global.VNI18n = VNI18n;
})(window);

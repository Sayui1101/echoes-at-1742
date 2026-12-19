/**
 * Pure Psychological Romance Horror Script for "Dư Âm Lúc 17:42"
 * Zero jump-scares, zero supernatural clichés — focuses on subtle emotional isolation,
 * quiet control, unreliable comfort, and human psychological tension.
 */
(function (global) {
  const VNStory = {
    endings: [
      {
        id: 'open_door',
        badge: 'TRUE ENDING • BÌNH MINH',
        title: 'Cánh Cửa Hé Mở',
        galleryText:
          'Bạn nhẹ nhàng nhưng dứt khoát từ chối sự giam hãm mang tên yêu thương, giúp Thùy Linh đối diện với nỗi sợ bị bỏ rơi để cả hai cùng bước ra thế giới ngoài kia.',
        summary:
          'Chiếc chìa khóa phòng câu lạc bộ được đặt lại lên mặt bàn gỗ. Không ai biến mất, cũng chẳng có phép màu nào—chỉ có hai người trẻ lần đầu dám nhìn thẳng vào nỗi bất an của nhau và chọn bước tiếp giữa ánh nắng sáng.',
        hint: 'Hãy giữ sự ấm áp với Thùy Linh nhưng đừng làm ngơ trước các dấu hiệu bất thường về điện thoại, sổ tay và những người bạn cũ.'
      },
      {
        id: 'just_us_two',
        badge: 'PSYCHOLOGICAL ENDING • ĐỒNG LÕA',
        title: 'Chỉ Còn Hai Đứa',
        galleryText:
          'Bạn chọn tắt hẳn điện thoại và tin vào sự êm đềm mà Thùy Linh dựng nên. Căn phòng nắng ấm trở lại như chưa từng có vết rạn—chỉ là từ giờ thế giới của bạn chỉ còn gói gọn sau cánh cửa này.',
        summary:
          'Ánh nắng chiều lại vàng rực lên trên mặt bàn gỗ. Tiếng đàn dịu dàng vang lên đều đặn như một vòng tay êm ái không bao giờ buông. Thùy Linh mỉm cười dựa đầu vào vai bạn: “Từ ngày mai, cậu không cần để ý ai ngoài mình nữa nhé.”',
        hint: 'Ở cao trào lúc 17:42, hãy chấp nhận sự sắp đặt của Thùy Linh và chọn ở lại bên cô ấy.'
      },
      {
        id: 'unread_message',
        badge: 'UNCANNY ENDING • ÁM ẢNH THẦM LẶNG',
        title: 'Tin Nhắn Lúc 17:45',
        galleryText:
          'Bạn lạnh lùng rời khỏi căn phòng câu lạc bộ mà không ngoái lại. Nhưng khi bật lại kết nối ngoài cổng trường, bạn nhận ra Thùy Linh vẫn luôn quan sát mình gần hơn bạn tưởng.',
        summary:
          'Ra tới bến xe buýt, bạn vội tắt chế độ máy bay trên điện thoại. Hàng loạt tin nhắn hỏi thăm từ An đổ về cùng lúc—và chỉ hai giây sau, một tin nhắn mới từ Thùy Linh hiện lên: “Cậu về cẩn thận nhé. Mình biết rõ chuyến xe nào cậu hay đi mà.”',
        hint: 'Hãy giữ khoảng cách hoài nghi và tự mình mở cửa rời đi khi đối chất với Thùy Linh.'
      }
    ],

    nodes: {
      // ==================================================
      // ACT 1: BUỔI CHIỀU NGỌT NGÀO (DDLC SLICE-OF-LIFE)
      // ==================================================
      prologue_1: {
        steps: [
          {
            bg: 'clubroom_day',
            clock: '17:15',
            location: 'Phòng Câu Lạc Bộ Văn Học',
            mood: 'warm',
            weather: 'sakura',
            charVisible: false,
            text: 'Nắng cuối chiều đổ dài qua khung cửa sổ cao của phòng Câu Lạc Bộ Văn Học, hắt những vệt sáng vàng nhạt lên từng dãy bàn gỗ.'
          },
          {
            speaker: 'Minh',
            text: '*Mình chỉ định ghé lại phòng sinh hoạt lấy nốt tập bản thảo viết dở trước khi mọi người nghỉ lễ, cứ tưởng giờ này câu lạc bộ đã khóa cửa rồi.*'
          },
          {
            charVisible: true,
            charExpr: 'smile',
            charPose: 'hand_chest',
            charPos: 'center',
            charEffect: 'bounce',
            speaker: 'Thùy Linh',
            text: 'A, Minh tới rồi kìa! May quá, mình cứ nghĩ hôm nay cậu bận đi cùng đám bạn lớp bên nên không ghé nữa.'
          },
          {
            speaker: 'Minh',
            text: 'Chào Linh. Hôm nay mọi người về hết rồi à? Sao chỉ có mình cậu ngồi trực phòng thế?'
          },
          {
            charExpr: 'shy',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: 'Ừm… mấy bạn kia nhắn xin nghỉ sớm vì bận ôn thi hết cả rồi. Còn mình thì tiện tay sắp lại giá sách với pha sẵn ấm trà nóng cho cậu đấy.'
          },
          {
            speaker: 'Minh',
            text: '*Trên chiếc bàn đầu dãy, hai tách sứ trắng đặt ngay ngắn cạnh cuốn sổ tay bìa kem. Ánh nắng chiếu lên mái tóc nâu mềm và chiếc nơ hồng xinh xắn khiến Linh trông dịu dàng lạ thường.*'
          },
          {
            charExpr: 'smile',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: 'Ngồi xuống đây đi Minh. Hôm nay cậu muốn uống tách nào trước?'
          }
        ],
        choicePrompt: 'Bạn sẽ chọn tách trà nào?',
        choices: [
          {
            label: '“Cho mình tách trà đào nhé, mùi thơm dễ chịu thật đấy.”',
            effects: (v) => {
              v.affection += 2;
              v.teaChoice = 'trà đào';
            },
            next: 'act1_tea_peach'
          },
          {
            label: '“Trà hoa cúc đi, uống vào giờ tan học thế này nhẹ người hẳn.”',
            effects: (v) => {
              v.affection += 2;
              v.teaChoice = 'trà hoa cúc';
            },
            next: 'act1_tea_chamomile'
          },
          {
            label: '“Ủa, sao cậu biết chắc hôm nay mình sẽ ghé mà pha sẵn hai tách?”',
            effects: (v) => {
              v.awareness += 2;
              v.teaChoice = 'trà đào';
            },
            next: 'act1_tea_curious'
          }
        ]
      },

      act1_tea_peach: {
        steps: [
          {
            charExpr: 'shy',
            charPose: 'hand_chest',
            charEffect: 'bounce',
            speaker: 'Thùy Linh',
            text: 'Hehe, mình đoán trúng phóc rồi nhé. Tuần trước thấy cậu khen trà đào ở quán đầu ngõ ngon, nên hôm nay mình mang thử sang đây pha đấy.'
          },
          {
            speaker: 'Minh',
            text: 'Cậu nhớ kỹ thật đấy, chỉ nói vu vơ một lần mà cũng để tâm.'
          }
        ],
        next: 'act1_conversation'
      },

      act1_tea_chamomile: {
        steps: [
          {
            charExpr: 'smile',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: 'Ừm, mấy hôm nay trông cậu hơi mệt vì thức khuya viết bài mà. Uống tách hoa cúc ấm cho đỡ căng thẳng nhé.'
          },
          {
            speaker: 'Minh',
            text: '*Sự chu đáo của Linh khiến không khí trong căn phòng bỗng trở nên gần gũi và yên bình hơn hẳn.*'
          }
        ],
        next: 'act1_conversation'
      },

      act1_tea_curious: {
        steps: [
          {
            charExpr: 'shy',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            text: 'Ơ… thì tuần nào vào thứ Sáu lúc năm giờ hơn cậu chẳng ghé câu lạc bộ một lát trước khi ra bến xe buýt sao?'
          },
          {
            charExpr: 'smile',
            speaker: 'Thùy Linh',
            text: 'Mình chỉ để ý lịch sinh hoạt của thành viên thôi mà. Uống đi kẻo nguội, mình pha đúng loại trà đào cậu thích đấy.'
          },
          {
            speaker: 'Minh',
            text: '*À đúng rồi… mình hay ghé đây vào thứ Sáu thật. Nhưng sao tự dưng lại thấy Linh nhớ từng khung giờ của mình chi tiết đến thế nhỉ?*'
          }
        ],
        next: 'act1_conversation'
      },

      act1_conversation: {
        steps: [
          {
            charExpr: 'smile',
            charPose: 'notebook',
            speaker: 'Thùy Linh',
            text: 'À Minh này, cậu đọc thử đoạn thơ ngắn mình mới viết ở trang đầu cuốn sổ này được không? Mình muốn nghe nhận xét thật lòng của mỗi cậu thôi.'
          },
          {
            speaker: 'Minh',
            text: 'Được chứ. Để mình xem nào…'
          },
          {
            sfx: 'page',
            speaker: 'Minh',
            text: '*Nét chữ của Linh tròn trịa, ngay ngắn đến mức gần như hoàn hảo. Bài thơ viết về một buổi chiều chỉ có hai người ngồi cạnh nhau bên khung cửa nắng.*'
          },
          {
            speaker: 'Minh',
            text: '*Nhưng ở dòng cuối cùng, có một câu chữ hơi nhỏ hơn phần còn lại:* “Nếu thế giới ngoài hành lang ồn ào quá, chỉ cần khép cửa lại là đủ rồi.”'
          }
        ],
        choicePrompt: 'Bạn sẽ nhận xét về bài thơ của Linh như thế nào?',
        choices: [
          {
            label: '“Lời thơ dịu dàng lắm, đọc xong tự nhiên thấy chỉ muốn ngồi đây thêm chút nữa.”',
            effects: (v) => {
              v.affection += 2;
            },
            next: 'act1_praise_warm'
          },
          {
            label: '“Hay thật, nhưng câu cuối nghe hơi cô đơn… cậu có hay cảm thấy mệt khi ở cùng mọi người không?”',
            effects: (v) => {
              v.affection += 1;
              v.awareness += 2;
            },
            next: 'act1_praise_deep'
          },
          {
            label: '“Mà Linh này, sao mấy tuần nay không thấy An với các bạn khác sinh hoạt nữa thế?”',
            effects: (v) => {
              v.awareness += 2;
              v.askedFriends = true;
            },
            next: 'act1_ask_friends'
          }
        ]
      },

      act1_praise_warm: {
        steps: [
          {
            charExpr: 'shy',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            text: 'Thật sao…? Nghe cậu nói vậy tự dưng mình thấy nhẹ nhõm hẳn. Chỉ cần Minh thích là mình vui rồi.'
          }
        ],
        next: 'act2_subtle_cracks'
      },

      act1_praise_deep: {
        steps: [
          {
            charExpr: 'thoughtful',
            charPose: 'notebook',
            speaker: 'Thùy Linh',
            text: '…Minh tinh ý thật đấy. Đôi lúc mình thấy người ngoài kia hay hứa hẹn nhiều lắm, nhưng rồi ai cũng dễ dàng bỏ đi.'
          },
          {
            charExpr: 'smile',
            speaker: 'Thùy Linh',
            text: 'Nên nếu có một nơi chỉ toàn những điều mình chắc chắn giữ được… chẳng phải tốt hơn sao?'
          }
        ],
        next: 'act2_subtle_cracks'
      },

      act1_ask_friends: {
        steps: [
          {
            charExpr: 'thoughtful',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: 'À… An nói với mình là dạo này bận học nhóm riêng với lớp mới rồi. Mấy bạn khác cũng bảo không hợp văn phong câu lạc bộ nữa.'
          },
          {
            charExpr: 'smile',
            speaker: 'Thùy Linh',
            text: 'Nhưng không sao đâu Minh. Ít người lại càng yên tĩnh, mình có thể chăm lo cho buổi đọc sách của hai đứa tốt hơn mà.'
          }
        ],
        next: 'act2_subtle_cracks'
      },

      // ==================================================
      // ACT 2: NHỮNG VẾT RẠN TÂM LÝ TINH TẾ
      // ==================================================
      act2_subtle_cracks: {
        steps: [
          {
            bg: 'clubroom_sunset',
            clock: '17:32',
            mood: 'sunset',
            weather: 'dust-warm',
            charExpr: 'smile',
            charPose: 'relaxed',
            speaker: 'Minh',
            text: 'Nắng ngoài cửa sổ dần ngả sang màu cam ấm. Mình liếc nhìn điện thoại đặt trên góc bàn xem An có nhắn gì về buổi học nhóm tối nay không.'
          },
          {
            speaker: 'Minh',
            text: '…Ơ? Màn hình điện thoại tối om. Khi bấm nút nguồn, góc trên hiện biểu tượng [[emphasis:Chế độ máy bay đang bật]].'
          },
          {
            speaker: 'Minh',
            text: 'Lạ thật. Lúc mới bước vào phòng mình vẫn còn nhận thông báo mà, sao tự dưng lại bật chế độ máy bay được nhỉ?'
          },
          {
            charExpr: 'smile',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            text: 'À, lúc nãy cậu ra bồn rửa tách trà, điện thoại cậu cứ rung liên tục trên mặt bàn gỗ làm xao nhãng không khí đọc thơ.'
          },
          {
            charExpr: 'shy',
            speaker: 'Thùy Linh',
            text: 'Thấy chỉ là mấy tin nhắn rủ đi chơi ồn ào của An thôi, nên mình tiện tay gạt tắt thông báo giúp cậu đấy. Minh không giận mình chứ?'
          },
          {
            speaker: 'Minh',
            text: '*Cô ấy nói câu đó bằng giọng nhẹ tênh và nụ cười ngọt ngào y như lúc mời mình uống trà. Không hề có chút bối rối nào như vừa làm một việc vượt quá giới hạn.*'
          },
          {
            charExpr: 'smile',
            speaker: 'Thùy Linh',
            text: 'À đúng rồi, An còn hỏi tối nay cậu có ra bến xe lúc năm giờ bốn mươi lăm không nữa. Mình định bảo cậu khỏi bận tâm mấy chuyện lặt vặt đó mà.'
          },
          {
            speaker: 'Minh',
            text: '*Khoan đã… màn hình khóa điện thoại của mình đâu có hiện đầy đủ nội dung tin nhắn khi chưa mở khóa. Làm sao Linh biết An nhắn về chuyến xe 17:45?*'
          }
        ],
        next: 'act2_corridor'
      },

      act2_corridor: {
        steps: [
          {
            bg: 'corridor_day',
            location: 'Hành Lang Tầng Hai',
            charVisible: false,
            speaker: 'Minh',
            text: 'Mình viện cớ đi vệ sinh một lát để ra ngoài hành lang hít thở. Không khí trong phòng tự dưng khiến lồng ngực mình hơi nặng nề.'
          },
          {
            sfx: 'tick',
            speaker: 'Minh',
            text: 'Hành lang giờ tan tầm vắng lặng hẳn. Mình đứng lại trước bảng thông báo cạnh cầu thang—tờ danh sách thành viên Câu Lạc Bộ Văn Học vẫn ghim ở đó.'
          },
          {
            speaker: 'Minh',
            text: 'Nhưng tên của bốn bạn khác… đều được gạch ngang gọn gàng bằng bút mực đỏ kèm dòng ghi chú nhỏ bằng chính nét chữ tròn trịa của Linh: *“Không phù hợp.”*'
          },
          {
            sfx: 'buzz',
            speaker: 'Minh',
            text: 'Mình đưa tay tắt chế độ máy bay. Vài giây sau, điện thoại rung nhẹ liên tiếp—mười mấy tin nhắn từ An từ hai hôm trước tới giờ hiện lên dồn dập:'
          },
          {
            speaker: 'Minh',
            text: '[[pause:“Minh ơi sao mấy hôm nay cậu đổi mật khẩu hay chặn tin nhắn tụi mình vậy?”]]\n[[pause:“Hôm trước Linh nói với tụi mình là cậu muốn tách nhóm để sinh hoạt riêng với cậu ấy…”]]'
          },
          {
            bg: 'corridor_pale',
            mood: 'pale',
            weather: 'dust-pale',
            speaker: 'Minh',
            text: '*Từng mảnh ký ức rời rạc bỗng khớp lại với nhau lạnh lẽo. Không phải mọi người tự rời bỏ câu lạc bộ… mà từng người một đã bị đẩy ra khỏi vòng tròn xung quanh mình.*'
          },
          {
            bg: 'clubroom_pale',
            location: 'Phòng Câu Lạc Bộ Văn Học',
            charVisible: true,
            charExpr: 'thoughtful',
            charPose: 'notebook',
            charPos: 'right',
            speaker: 'Minh',
            text: 'Khi mình quay lại cửa phòng, nắng chiều đã tắt hẳn, nhường chỗ cho thứ ánh sáng xám lạnh cuối ngày. Linh vẫn ngồi bên bàn, cuốn sổ tay của cô ấy đang mở rộng.'
          }
        ],
        choicePrompt: 'Khi nhận ra sự thật phía sau sự dịu dàng ấy, bạn làm gì?',
        choices: [
          {
            label: 'Hỏi thẳng Linh về những tin nhắn của An và tờ danh sách ngoài bảng thông báo.',
            effects: (v) => {
              v.awareness += 3;
            },
            next: 'act2_confront_direct'
          },
          {
            label: 'Bước lại gần liếc xem cuốn sổ tay đang mở trên bàn trước khi lên tiếng.',
            effects: (v) => {
              v.awareness += 3;
              v.clueNotebook = true;
            },
            next: 'act2_read_notebook'
          },
          {
            label: 'Ngồi xuống đối diện, nhẹ giọng hỏi thật xem Linh đang sợ điều gì.',
            effects: (v) => {
              v.affection += 3;
              v.awareness += 2;
            },
            next: 'act2_empathy_probe'
          }
        ]
      },

      act2_confront_direct: {
        steps: [
          {
            charPos: 'center',
            charExpr: 'thoughtful',
            charPose: 'relaxed',
            speaker: 'Minh',
            text: '“Linh. Cậu đã xem mật khẩu điện thoại của mình đúng không? Và chuyện cậu nói với An rằng mình không muốn gặp tụi bạn nữa là sao?”'
          },
          {
            charExpr: 'intense',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: '…Cậu bật lại mạng rồi à, Minh?'
          },
          {
            charExpr: 'intense',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: 'Mình chỉ làm giúp cậu phần việc khó mở lời thôi. Cậu lúc nào cũng cả nể, không dám từ chối họ—trong khi chính cậu từng nói ở cạnh mình cậu mới thấy bình yên nhất.'
          }
        ],
        next: 'act3_climax'
      },

      act2_read_notebook: {
        steps: [
          {
            sfx: 'page',
            charPos: 'right',
            speaker: 'Minh',
            text: 'Mình tiến lại bên bàn trước khi Linh kịp gấp sổ. Các trang giấy được chia cột tỉ mỉ như một bảng kế hoạch.'
          },
          {
            speaker: 'Minh',
            text: '“17:15 — Minh thích ngồi góc gần cửa sổ. Pha {{teaChoice}} để cậu ấy thoải mái nói chuyện.”\n“17:30 — Tắt thông báo điện thoại nếu có tin nhắn từ An.”'
          },
          {
            charExpr: 'intense',
            charPos: 'center',
            charPose: 'notebook',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: '[[pause:Cậu đọc rồi à…]] Đừng nhìn mình bằng ánh mắt đó chứ, Minh. Nếu không ghi chép kỹ như vậy, làm sao mình hiểu cậu hơn tất cả những người ngoài kia được?'
          }
        ],
        next: 'act3_climax'
      },

      act2_empathy_probe: {
        steps: [
          {
            charPos: 'center',
            charExpr: 'thoughtful',
            charPose: 'relaxed',
            speaker: 'Minh',
            text: '“Linh à… chuyện cậu tắt điện thoại của mình và bảo mọi người rời câu lạc bộ—cậu đang sợ nếu mình ra ngoài kia, mình sẽ quên mất cậu đúng không?”'
          },
          {
            charExpr: 'hurt',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            text: '…'
          },
          {
            charExpr: 'intense',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: 'Cậu thông minh hơn mình nghĩ nhiều đấy, Minh. Nhưng biết rồi thì sao chứ? Cậu có dám chắc nếu hôm nay cậu bước ra ngoài, ngày mai cậu vẫn quay lại nhìn mình như lúc này không?'
          }
        ],
        next: 'act3_climax'
      },

      // ==================================================
      // ACT 3: ĐỐI THOẠI TÂM LÝ LÚC 17:42
      // ==================================================
      act3_climax: {
        steps: [
          {
            bg: 'clubroom_pale',
            clock: '17:42',
            mood: 'pale',
            weather: 'dust-pale',
            sfx: 'tick',
            charVisible: true,
            charExpr: 'intense',
            charPose: 'relaxed',
            charPos: 'center',
            charEffect: 'closer',
            speaker: 'Minh',
            text: 'Kim đồng hồ trên tường nhích sang 17:42. Ngoài kia chỉ còn ba phút nữa là chuyến xe buýt cuối cùng rời bến.'
          },
          {
            speaker: 'Minh',
            text: 'Linh không hề gào thét hay tỏ ra giận dữ. Ngược lại, cô ấy bước nhẹ thêm một bước, đặt chiếc chìa khóa cửa phòng ngay cạnh tách trà ấm.'
          },
          {
            charExpr: 'intense',
            charPose: 'hand_chest',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: 'Minh à, nghe mình nói một lần cuối nhé. Ở ngoài căn phòng này, người ta chỉ nhớ đến cậu khi cần nhờ vả hoặc tán gẫu cho qua ngày.'
          },
          {
            charExpr: 'intense',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: 'Chỉ có mình thuộc lòng từng câu cậu viết, từng loại trà cậu thích, và sẵn sàng dọn sạch mọi phiền nhiễu xung quanh để cậu được yên ổn.'
          },
          {
            charExpr: 'shy',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: 'Cậu không cần đi đâu cả. Chỉ cần đặt điện thoại xuống bàn và ở lại đây với mình… mình sẽ không bao giờ làm cậu tổn thương đâu.'
          },
          {
            speaker: 'Minh',
            text: '*Trong căn phòng tĩnh lặng đến mức nghe rõ cả tiếng tích tắc của đồng hồ, lời đề nghị ấy nghe vừa ấm áp đến lạ, lại vừa ngột ngạt đến lạnh sống lưng.*'
          }
        ],
        choicePrompt: 'Lúc 17:42, bạn sẽ đưa ra quyết định nào?',
        choices: [
          {
            label: 'Đặt tay lên vai Linh, từ chối sự kiểm soát nhưng hứa vẫn gặp cô ấy vào ngày mai một cách bình đẳng.',
            condition: (v) => v.affection >= 3 && v.awareness >= 3,
            next: 'branch_true_ending'
          },
          {
            label: 'Giữ bình tĩnh nói rõ ranh giới của cả hai và thuyết phục Linh trả lại không gian tự do cho mình.',
            condition: (v) => !(v.affection >= 3 && v.awareness >= 3),
            next: (v) => (v.affection >= 3 ? 'branch_true_ending' : 'branch_escape_ending')
          },
          {
            label: '“Ừ… ngoài kia mệt mỏi quá rồi. Hôm nay mình không bắt chuyến xe đó nữa.”',
            ominous: true,
            next: 'branch_psych_ending'
          },
          {
            label: 'Cầm cặp đứng dậy, lạnh lùng cầm chìa khóa mở cửa bước thẳng ra ngoài.',
            next: 'branch_escape_ending'
          }
        ]
      },

      // ==================================================
      // ENDING 1: TRUE ENDING — CÁNH CỬA HÉ MỞ
      // ==================================================
      branch_true_ending: {
        steps: [
          {
            charExpr: 'hurt',
            charPose: 'hand_chest',
            speaker: 'Minh',
            text: '“Linh nghe này. Mình rất trân trọng sự quan tâm của cậu—thật lòng đấy. Nhưng thích một người không phải là nhốt người đó trong căn phòng chỉ có hai đứa.”'
          },
          {
            speaker: 'Minh',
            text: '“Nếu cậu xóa tin nhắn của bạn bè mình, đó không còn là bảo vệ nữa… mà là vì cậu sợ mất mình đến mức không tin tưởng mình.”'
          },
          {
            charExpr: 'hurt',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: '…Minh…'
          },
          {
            charExpr: 'thoughtful',
            speaker: 'Thùy Linh',
            text: 'Mình… mình chỉ sợ nếu không làm thế, cậu cũng sẽ giống như mọi người, quay lưng đi lúc nào không hay.'
          },
          {
            speaker: 'Minh',
            text: '“Mình sẽ không biến mất đâu. Nhưng ngày mai, cả cậu và mình đều phải bước ra ngoài kia và đối mặt với mọi người bình thường, được không?”'
          },
          {
            bg: 'sakura_gate',
            clock: '07:30',
            location: 'Cổng Trường • Sáng Hôm Sau',
            mood: 'dawn',
            weather: 'sakura',
            sfx: 'chime',
            charExpr: 'shy',
            charPose: 'hand_chest',
            charPos: 'center',
            charEffect: 'bounce',
            speaker: 'Thùy Linh',
            text: '…Cảm ơn cậu vì đã không ghét bỏ mình, Minh. Hôm nay trời nắng đẹp thật đấy. Mình… mình đã nhắn xin lỗi An rồi.'
          },
          {
            charExpr: 'smile',
            speaker: 'Minh',
            text: '*Dưới tán anh đào trước cổng trường, nụ cười của Linh cuối cùng cũng không còn chút gồng mình nào nữa—nhẹ nhàng và chân thật như lần đầu hai đứa gặp nhau.*'
          }
        ],
        ending: 'open_door'
      },

      // ==================================================
      // ENDING 2: PSYCHOLOGICAL ENDING — CHỈ CÒN HAI ĐỨA
      // ==================================================
      branch_psych_ending: {
        steps: [
          {
            speaker: 'Minh',
            text: 'Mình nhìn màn hình điện thoại đang sáng lên những dòng tin nhắn từ bạn bè… rồi tự tay nhấn nút nguồn tắt hẳn.'
          },
          {
            speaker: 'Minh',
            text: '“Cậu nói đúng, Linh. Ngoài kia ồn ào quá. Hôm nay mình ở lại đây với cậu.”'
          },
          {
            bg: 'clubroom_day',
            clock: '17:42',
            mood: 'warm',
            weather: 'dust-warm',
            sfx: 'chime',
            charExpr: 'smile',
            charPose: 'hand_chest',
            charEffect: 'closer',
            speaker: 'Thùy Linh',
            text: 'Thật tuyệt vời. Mình biết kiểu gì Minh cũng hiểu lòng mình nhất mà.'
          },
          {
            speaker: 'Minh',
            text: '*Ánh đèn chiều trong phòng bỗng sáng ấm trở lại đến kỳ lạ. Nhưng khi mình liếc nhìn cánh cửa gỗ—tiếng lách tách nhỏ vang lên khi Linh khẽ xoay chốt khóa từ bên trong.*'
          },
          {
            charExpr: 'intense',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            text: '[[pause:Từ giờ trở đi, thế giới của Minh chỉ cần có mỗi mình thôi nhé. Mình hứa sẽ không để bất kỳ ai bước vào làm phiền chúng ta nữa đâu.]]'
          }
        ],
        ending: 'just_us_two'
      },

      // ==================================================
      // ENDING 3: UNCANNY ENDING — TIN NHẮN LÚC 17:45
      // ==================================================
      branch_escape_ending: {
        steps: [
          {
            speaker: 'Minh',
            text: '“Xin lỗi Linh, nhưng chuyện này đi quá xa rồi. Mình phải về ngay bây giờ.”'
          },
          {
            charExpr: 'intense',
            charPose: 'relaxed',
            speaker: 'Thùy Linh',
            eerieSpeaker: true,
            text: '…Ra vậy. Cậu vẫn chọn rời đi sao, Minh?'
          },
          {
            charVisible: false,
            bg: 'corridor_pale',
            location: 'Hành Lang • 17:43',
            mood: 'pale',
            weather: 'dust-pale',
            speaker: 'Minh',
            text: 'Mình vơ vội balo, giật lấy chiếc chìa khóa trên bàn để mở cửa bước nhanh ra hành lang. Phía sau lưng, Linh không hề đuổi theo—chỉ đứng lặng nhìn.'
          },
          {
            bg: 'sakura_gate',
            clock: '17:45',
            location: 'Bến Xe Buýt Cổng Trường',
            sfx: 'buzz',
            speaker: 'Minh',
            text: 'Chạy tới bến xe đúng lúc trời sẩm tối, mình thở phào mở điện thoại lên. Tin nhắn của An ùa về tới tấp—nhưng rồi màn hình rung thêm một nhịp nữa.'
          },
          {
            sfx: 'buzz',
            speaker: 'Minh',
            text: 'Một tin nhắn mới từ **Thùy Linh**:\n[[emphasis:“Cậu quên áo khoác ở ghế rồi nè. Không sao đâu, mình biết rõ chuyến xe buýt số 08 cậu hay đi về tới khu nhà cậu lúc mấy giờ mà. Mai mình mang sang nhé.”]]'
          }
        ],
        ending: 'unread_message'
      }
    }
  };

  global.VNStory = VNStory;
})(window);

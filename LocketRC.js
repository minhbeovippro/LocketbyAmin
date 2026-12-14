var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = JSON.parse($response.body);

if (ua.includes("Locket")) {
    obj.entries = obj.entries || {};

    // ============================================================
    // 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL
    // ============================================================
    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            appIconPicker: "enabled",
            camera_roll: "enabled",
            cameraRoll: "enabled",
            camera_roll_video: "enabled",
            camera_roll_video_30s: "enabled",
            camera_roll_video_upload: "enabled",
            camera_roll_video_upload_30s: "enabled",
            camera_roll_longer_video: "enabled",
            camera_roll_longer_video_30s: "enabled",
            cameraRollVideo: "enabled",
            camera_theme: "enabled",
            cameraTheme: "enabled",
            gold_camera_themes: "enabled",
            locket_views: "enabled",
            locketViews: "enabled",
            long_captions: "enabled",
            longCaptions: "enabled",
            longer_video: "enabled",
            longerVideo: "enabled",
            longer_videos: "enabled",
            longerVideos: "enabled",
            longer_video_30s: "enabled",
            extended_video_30s: "enabled",
            video_recording: "enabled",
            videoRecording: "enabled",
            unlimited_friends: "enabled",
            unlimitedFriends: "enabled",
            priority_support: "enabled",
            prioritySupport: "enabled",
            profile_badge: "enabled",
            profileBadge: "enabled",
            gold_badge: "enabled",
            goldBadge: "enabled",
            verified_badge: "enabled",
            verifiedBadge: "enabled",
            remove_ads: "enabled",
            removeAds: "enabled",
            video: "enabled",
            video_upload: "enabled",
            videoUpload: "enabled",
            custom_widget_frames: "enabled",
            customWidgetFrames: "enabled",
            custom_widget_frames_event: "enabled",
            widget_frame: "enabled",
            widget_frame_event: "enabled",
            streak_recovery: "enabled",
            streakRecovery: "enabled",
            streak_freeze: "enabled",
            streakFreeze: "enabled",
            streak_shields: "enabled",
            streakShields: "enabled",
            unlimited_streak_restores: "enabled",
            unlimitedStreakRestores: "enabled",
            camera_filter: "enabled",
            camera_filters: "enabled",
            cameraFilters: "enabled",
            filter: "enabled",
            filters: "enabled",
            camera_filters_enabled: "enabled",
            camera_filter_sheet: "enabled",
            cameraFilterSheet: "enabled",
            camera_filter_selection: "enabled",
            filter_selection: "enabled",
            camera_filter_effects: "enabled",
            filter_studio: "enabled",
            camera_filter_button: "enabled",
            filter_button: "enabled",
            premium_filters: "enabled",
            custom_filters: "enabled",
            customFilters: "enabled",
            allows_custom_filters: "enabled",
            allowsCustomFilters: "enabled",
            custom_filter_generation: "enabled",
            customFilterGeneration: "enabled",
            ai_filter: "enabled",
            ai_filters: "enabled",
            aiFilters: "enabled",
            ai_looks: "enabled",
            aiLooks: "enabled",
            ai_generation: "enabled",
            aiGeneration: "enabled",
            create_look: "enabled",
            createLook: "enabled",
            create_looks: "enabled",
            createLooks: "enabled",
            generative_filters: "enabled",
            generativeFilters: "enabled",
            generative_ai: "enabled",
            generativeAi: "enabled",
            prompt_filters: "enabled",
            promptFilters: "enabled",
            custom_appearance: "enabled",
            customAppearance: "enabled",
            makeover: "enabled",
            makeoverEnabled: "enabled",
            camera_styles: "enabled",
            cameraStyles: "enabled",
            camera_styles_enabled: "enabled",
            camera_viewfinder_controls: "enabled",
            cameraViewfinderControls: "enabled",
            profile_theme_override: "enabled",
            calendar_friend_birthdays: "enabled",
            app_icon_alternate_collection: "enabled",
            holiday_effects: "enabled",
            holidayEffects: "enabled",
            holiday_filters: "enabled",
            holidayFilters: "enabled",
            holiday_moments: "enabled",
            holidayMoments: "enabled",
            view_holiday_moments: "enabled",
            viewHolidayMoments: "enabled",
            can_view_holiday_effects: "enabled",
            canViewHolidayEffects: "enabled",
            seasonal_effects: "enabled",
            seasonalEffects: "enabled",
            seasonal_frames: "enabled",
            seasonalFrames: "enabled",
            view_all_history: "enabled",
            viewAllHistory: "enabled",
            past_moments: "enabled",
            pastMoments: "enabled",
            all_access: "enabled",
            allAccess: "enabled",
            gold_entitlement: "enabled",
            goldEntitlement: "enabled",
            camera_filter_holidays: "enabled",
            cameraFilterHolidays: "enabled",
            effects: "enabled",
            filter_packs: "enabled",
            filterPacks: "enabled",
            moment_effects: "enabled",
            momentEffects: "enabled",
            moment_reactions_effects: "enabled",
            momentReactionsEffects: "enabled",
            calendar_rewind: "enabled",
            calendarRewind: "enabled",
            locket_yearbook: "enabled",
            locketYearbook: "enabled",
            yearbook: "enabled",
            year_in_review: "enabled",
            yearInReview: "enabled",
            ghost_mode: "enabled",
            ghostMode: "enabled",
            stealth_views: "enabled",
            stealthViews: "enabled",
            incognito_views: "enabled",
            incognitoViews: "enabled",
            music_caption_full_preview: "enabled",
            musicCaptionFullPreview: "enabled",
            music_caption_lyrics: "enabled",
            musicCaptionLyrics: "enabled",
            camera_hdr: "enabled",
            cameraHdr: "enabled",
            camera_stabilization: "enabled",
            cameraStabilization: "enabled",
            fps_60: "enabled",
            fps60: "enabled",
            debug_menu: "enabled",
            debugMenu: "enabled",
            developer_mode: "enabled",
            developerMode: "enabled",
            celebrity_inbox: "enabled",
            celebrityInbox: "enabled",
            conversation_drafts: "enabled",
            conversationDrafts: "enabled",
            user_data_export: "enabled",
            userDataExport: "enabled",
            username_suggestions: "enabled",
            usernameSuggestions: "enabled",
            create_filter: "disabled"
        }),
        feature_gates_override: JSON.stringify({
            camera_styles: true,
            cameraStyles: true,
            camera_viewfinder_controls: true,
            cameraViewfinderControls: true,
            camera_theme: true,
            cameraTheme: true,
            gold_camera_themes: true,
            app_icon_picker: "enabled",
            appIconPicker: "enabled",
            camera_roll: "enabled",
            cameraRoll: "enabled",
            camera_filter_sheet: "enabled",
            cameraFilterSheet: "enabled",
            camera_filters: "enabled",
            cameraFilters: "enabled",
            custom_filters: "enabled",
            customFilters: "enabled",
            allows_custom_filters: "enabled",
            allowsCustomFilters: "enabled",
            custom_filter_generation: "enabled",
            customFilterGeneration: "enabled",
            ai_looks: "enabled",
            aiLooks: "enabled",
            ai_filters: "enabled",
            aiFilters: "enabled",
            ai_generation: "enabled",
            aiGeneration: "enabled",
            create_look: "enabled",
            createLook: "enabled",
            create_looks: "enabled",
            createLooks: "enabled",
            generative_filters: "enabled",
            generativeFilters: "enabled",
            generative_ai: "enabled",
            generativeAi: "enabled",
            prompt_filters: "enabled",
            promptFilters: "enabled",
            custom_appearance: "enabled",
            customAppearance: "enabled",
            makeover: "enabled",
            makeoverEnabled: "enabled",
            verified_badge: "enabled",
            verifiedBadge: "enabled",
            locket_views: "enabled",
            locketViews: "enabled",
            long_captions: "enabled",
            longCaptions: "enabled",
            longer_video: "enabled",
            longerVideo: "enabled",
            longer_videos: "enabled",
            longerVideos: "enabled",
            video_recording: "enabled",
            videoRecording: "enabled",
            video_upload: "enabled",
            videoUpload: "enabled",
            camera_roll_video: "enabled",
            cameraRollVideo: "enabled",
            unlimited_friends: "enabled",
            unlimitedFriends: "enabled",
            priority_support: "enabled",
            prioritySupport: "enabled",
            profile_badge: "enabled",
            profileBadge: "enabled",
            remove_ads: "enabled",
            removeAds: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            customWidgetFrames: "enabled",
            streak_recovery: "enabled",
            streakRecovery: "enabled",
            holiday_effects: "enabled",
            holidayEffects: "enabled",
            holiday_filters: "enabled",
            holidayFilters: "enabled",
            holiday_moments: "enabled",
            holidayMoments: "enabled",
            view_holiday_moments: "enabled",
            viewHolidayMoments: "enabled",
            can_view_holiday_effects: "enabled",
            canViewHolidayEffects: "enabled",
            seasonal_effects: "enabled",
            seasonalEffects: "enabled",
            seasonal_frames: "enabled",
            seasonalFrames: "enabled",
            view_all_history: "enabled",
            viewAllHistory: "enabled",
            past_moments: "enabled",
            pastMoments: "enabled",
            all_access: "enabled",
            allAccess: "enabled",
            gold_entitlement: "enabled",
            goldEntitlement: "enabled",
            camera_filter_holidays: "enabled",
            cameraFilterHolidays: "enabled",
            effects: "enabled",
            filter_packs: "enabled",
            filterPacks: "enabled",
            moment_effects: "enabled",
            momentEffects: "enabled",
            moment_reactions_effects: "enabled",
            momentReactionsEffects: "enabled",
            calendar_rewind: "enabled",
            calendarRewind: "enabled",
            locket_yearbook: "enabled",
            locketYearbook: "enabled",
            yearbook: "enabled",
            year_in_review: "enabled",
            yearInReview: "enabled",
            streak_freeze: "enabled",
            streakFreeze: "enabled",
            streak_shields: "enabled",
            streakShields: "enabled",
            unlimited_streak_restores: "enabled",
            unlimitedStreakRestores: "enabled",
            ghost_mode: "enabled",
            ghostMode: "enabled",
            stealth_views: "enabled",
            stealthViews: "enabled",
            incognito_views: "enabled",
            incognitoViews: "enabled",
            music_caption_full_preview: "enabled",
            musicCaptionFullPreview: "enabled",
            music_caption_lyrics: "enabled",
            musicCaptionLyrics: "enabled",
            camera_hdr: "enabled",
            cameraHdr: "enabled",
            camera_stabilization: "enabled",
            cameraStabilization: "enabled",
            fps_60: "enabled",
            fps60: "enabled",
            debug_menu: "enabled",
            debugMenu: "enabled",
            developer_mode: "enabled",
            developerMode: "enabled",
            celebrity_inbox: "enabled",
            celebrityInbox: "enabled",
            conversation_drafts: "enabled",
            conversationDrafts: "enabled",
            user_data_export: "enabled",
            userDataExport: "enabled",
            username_suggestions: "enabled",
            usernameSuggestions: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true,
            custom_widget_frames_event: true,
            camera_filter: true,
            camera_filter_sheet: true,
            camera_filter_effects: true,
            profile_theme_override: true,
            calendar_friend_birthdays: true,
            app_icon_alternate_collection: true,
            holiday_effects: false,
            holiday_filters: false,
            filters: false,
            camera_filters: false
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),
        history_gold_upsell_slot_config: JSON.stringify({
            appearance_probability: 0,
            uid: "disabled",
            show_first_probability: 0,
            first_slot_position: 999999,
            interval: 999999
        }),
        holiday_effects_enabled: "true",
        holiday_filters_enabled: "true",
        holiday_moments_enabled: "true",
        camera_filter_holidays_enabled: "true",
        can_view_holiday_effects: "true",
        view_holiday_moments: "true",
        camera_filter_sheet_enabled: "true",
        allows_custom_filters: "true",
        show_filter_button: "true",
        custom_filters_enabled: "true",
        custom_filters_unlocked: "true",
        custom_filter_quota: "9999",
        custom_filters_max_per_day: "9999",
        unlimited_custom_filters: "true",
        ai_looks_enabled: "true",
        create_look_enabled: "true",
        create_looks_enabled: "true",
        makeover_enabled: "true",
        custom_appearance_enabled: "true",
        share_history_prompt_enabled: "false",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        conversation_drafts_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true",
        material_blur: "regular",
        mh_mic_enabled_v16: "true",
        cameraRollSecondaryFlashButtonEnabled: "true",
        qrCodeScanningEnabled: "true",
        longerVideosEnabled: "true",
        livePhotoCaptureEnabled: "true",
        LocketConfigBeta: "true",
        gold_subscription_override: "true",
        test_flight_purchase_override_enabled: "true",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true",
        year_of_the_horse_icon_enabled: "true"
    });
    
    // ============================================================
    // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
    // ============================================================
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });
    
    // ============================================================
    // 3. CAMERA, VIDEO, FILTERS & UPLOAD QUALITY (60.0s KỊCH TRẦN HỢP LỆ)
    // ============================================================
    var MY_VIDEO_DURATION = 60.0;
    var durationStr = "60.0";
    var MAX_UPLOAD_BYTES = 104857600;
    
    var cameraConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION,
        videoMaxDuration: MY_VIDEO_DURATION,
        video_duration: MY_VIDEO_DURATION,
        videoDuration: MY_VIDEO_DURATION,
        ultra_wide: true,
        ultraWide: true,
        volume_button: true,
        volumeButton: true,
        flash_button: true,
        telephoto: true,
        srgb: true,
        lanczos: true,
        hdr: true,
        hdr_video: true,
        stabilization: true,
        fps_60: true,
        filters: true,
        effects: true,
        microphone: true,
        microphone_enabled: true,
        sound_enabled: true,
        quality_mbps: 0.8,
        qualityMbps: 0.8
    };
    
    var cameraRollConfig = {
        gold_max_duration: MY_VIDEO_DURATION,
        goldMaxDuration: MY_VIDEO_DURATION,
        video_max_duration: MY_VIDEO_DURATION,
        videoMaxDuration: MY_VIDEO_DURATION,
        max_duration: MY_VIDEO_DURATION,
        maxDuration: MY_VIDEO_DURATION,
        trim_max_duration: MY_VIDEO_DURATION,
        trimMaxDuration: MY_VIDEO_DURATION,
        camera_roll_max_duration: MY_VIDEO_DURATION,
        camera_roll_video_max_duration: MY_VIDEO_DURATION,
        maximum_duration: MY_VIDEO_DURATION,
        maximumDuration: MY_VIDEO_DURATION,
        longer_videos_enabled: true,
        max_file_size: MAX_UPLOAD_BYTES,
        max_upload_bytes: MAX_UPLOAD_BYTES,
        max_size_bytes: MAX_UPLOAD_BYTES,
        quality_mbps: 1.0,
        qualityMbps: 1.0,
        flash_button: true
    };
    
    var filterIds = [
        "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
        "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
        "tatted", "mohawk", "braces", "slimed", "princess",
        "disco_lights", "cash_money", "happy_birthday", "cutesy", "sticker_face",
        "flower_crown", "love_bug", "wedding", "cowboy_cowgirl", "giraffe",
        "clown", "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun",
        "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"
    ];
    
    obj.entries.camera = JSON.stringify(cameraConfig);
    obj.entries.camera_roll = JSON.stringify(cameraRollConfig);
    obj.entries.video_config = JSON.stringify({
        enabled: true,
        max_duration: MY_VIDEO_DURATION,
        recording_duration: MY_VIDEO_DURATION,
        longer_videos_duration: MY_VIDEO_DURATION,
        camera_roll_enabled: true,
        max_length: MY_VIDEO_DURATION
    });
    obj.entries.android_camera_video_recording = JSON.stringify({
        free: { maximum_duration: 60000, size: 720, file_type: "mp4", video_codec: "h265" },
        gold: { maximum_duration: 60000, size: 1080, file_type: "mp4", video_codec: "h265" }
    });
    
    Object.assign(obj.entries, {
        live_photos: JSON.stringify({
            capture: true,
            video: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_filter_config: JSON.stringify({
            camera_filter_storage_bucket: "gs://locket-public.locket.camera/filters",
            allows_custom_filters: true,
            show_filter_button: true,
            sheet_enabled: true,
            open_sheet_immediately: true,
            bypass_paywall: true,
            is_gold_required: false,
            gold_required: false,
            requires_gold: false,
            is_free: true,
            custom_filters_enabled: true,
            custom_filters_unlocked: true,
            custom_filter_generation_enabled: true,
            allows_custom_prompts: true,
            unlimited_custom_filters: true,
            max_custom_filters: 9999,
            custom_filter_quota: 9999,
            ai_looks_enabled: true,
            ai_filters_enabled: true,
            generative_filters_enabled: true,
            sheet_filters: [
                { title: { en: "Goofy" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"] },
                { title: { en: "Looks" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces", "bye_brows"] },
                { title: { en: "Celebrate" }, filter_ids: ["slimed", "princess", "disco_lights", "cash_money", "happy_birthday"] },
                { title: { en: "Cute" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] },
                { title: { en: "Costumes" }, filter_ids: ["wedding", "cowboy_cowgirl", "giraffe", "clown"] },
                { title: { en: "Holidays" }, filter_ids: ["easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"] }
            ],
            picker_filters: filterIds
        }),
        capture_classification_config: JSON.stringify({
            detection: true,
            debug_caption: false,
            expanded_sheet_legacy_support: true,
            display_reaction_suggestions: true
        }),
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        camera_roll_video_max_duration: durationStr,
        camera_roll_max_duration: durationStr,
        camera_roll_duration: durationStr,
        max_video_duration: durationStr,
        video_max_duration: durationStr,
        video_trim_max_duration: durationStr,
        trim_max_duration: durationStr,
        gold_max_duration: durationStr,
        goldMaxDuration: durationStr,
        longer_video_duration: durationStr,
        longer_videos_duration: durationStr,
        longer_video_max_duration: durationStr,
        longer_videos_max_duration: durationStr,
        video_duration: durationStr,
        video_record_max_duration: durationStr,
        video_record_duration: durationStr,
        max_recorded_duration: durationStr,
        recording_max_duration: durationStr,
        recording_duration: durationStr,
        maximum_duration: durationStr,
        video_maximum_duration: durationStr,
        camera_video_maximum_duration: durationStr,
        video_recording_maximum_duration: durationStr,
        max_file_size: String(MAX_UPLOAD_BYTES),
        max_upload_bytes: String(MAX_UPLOAD_BYTES),
        video_max_size_bytes: String(MAX_UPLOAD_BYTES),
        video_bitrate_bytes: "8000000",
        video_quality: "high",
        video_quality_mbps: "1.0",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "1.0",
        upload_main_image_size: "4320",
        upload_thumbnail_image_quality: "1.0",
        upload_thumbnail_image_size: "1440",
        camera_filters_enabled: "true",
        filter_studio_enabled: "true",
        camera_filter_button_enabled: "true",
        ai_filters_enabled: "true",
        generative_ai_enabled: "true",
        camera_filter_gold_only: "false",
        requires_gold_for_filters: "false",
        camera_filter_storage_bucket: "gs://locket-public.locket.camera/filters",
        camera_styles_enabled: "true",
        camera_styles_premium: "false",
        camera_style_entry: "true",
        camera_style_library: "true",
        camera_style_gold_badge: "true",
        camera_style_lofi: "true",
        camera_style_cybershot_w80: "true",
        camera_style_digicam: "true",
        camera_style_fisheye: "true",
        camera_style_funsaver: "true",
        camera_style_instax_mini_12: "true",
        camera_style_laptop: "true",
        camera_style_leica_m6: "true",
        camera_style_polaroid_600: "true",
        camera_style_quicksnap: "true",
        camera_style_ricoh_gr_iii: "true",
        camera_style_super_8: "true",
        camera_style_vhs: "true",
        camera_style_polaroid_sx70: "true",
        camera_style_contax_t2: "true",
        camera_style_pentax_k1000: "true",
        camera_style_kodak_portra: "true",
        camera_style_fujifilm_superia: "true",
        camera_style_canon_ae1: "true",
        camera_style_sony_dsc: "true",
        camera_style_gopro: "true",
        camera_style_cinema: "true",
        camera_style_vintage: "true",
        camera_style_retro: "true",
        camera_style_ccd: "true",
        camera_style_film: "true",
        camera_style_bw: "true",
        camera_style_tooltip_shown: "true",
        camera_style_tooltip_tapped: "true",
        camera_style_upsell: "false",
        camera_theme_upsell: "false",
        camera_viewfinder_controls: "true",
        camera_viewfinder_shop_button_hidden: "false",
        camera_volume_button_enabled: "true",
        gold_camera_themes: "true",
        gold_camera_themes_profile_menu: "true",
        opened_camera_theme_sheet: "true",
        attempted_premium_camera_style_capture: "true",
        camera_hdr_enabled: "true",
        camera_stabilization_enabled: "true",
        video_stabilization_enabled: "true",
        high_quality_video_playback: "true"
    });

    // ============================================================
    // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
    // ============================================================
    Object.assign(obj.entries, {
        max_friends_count: "999999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999999",
        celebrity_inbox_limit: "999999999",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "🌟🫶🌟" }, { threshold: 2000, emoji: "✨💟✨" }, { threshold: 5000, emoji: "⚡️😵‍💫⚡" }, { threshold: 10000, emoji: "✨⚡️😱⚡✨" } ]}),
        friend_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "✨💗✨" }, { threshold: 2000, emoji: "✨️⭐️✨" }, { threshold: 5000, emoji: "✨💎✨" }, { threshold: 10000, emoji: "✨🔐💛✨" } ]}),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "false",
        show_friend_suggestions_by_default: "false",
        emoji_friend_suggestions: "false",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "false",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "false",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true",
    });


    // ============================================================
    // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
    // ============================================================
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        streak.streak_freeze_enabled = true;
        streak.unlimited_streak_restores = true;
        streak.grace_period_days = 365;
        streak.recovery_window_days = 365;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}
    
    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        send_to_self_only_mode: "always_enabled",
        time_travel_rewind_v2_enabled: "true",
        conversation_drafts_enabled: "true",
        calendar_delete_moment_enabled: "true",
        calendar_rewind_enabled: "true",
        locket_yearbook_enabled: "true",
        yearbook_enabled: "true",
        year_in_review_enabled: "true",
        streak_freeze_enabled: "true",
        unlimited_streak_restores: "true",
        streak_grace_period_days: "365",
        streak_restore_without_gold: "true",
        anonymous_views_enabled: "true",
        stealth_views: "true",
        incognito_views_enabled: "true",
        hide_view_receipt: "true",
        music_caption_full_song_preview: "true",
        music_caption_lyrics_enabled: "true",
        audio_messages_enabled: "true",
        voice_messages_enabled: "true",
        voice_caption_enabled: "true",
        longer_audio_captions: "true",
        burst_reactions_enabled: "true",
        reaction_sound_effects: "true",
        custom_reactions_enabled: "true",
        ghost_mode_viewing: "true",
        read_receipts_disabled: "true",
        save_moment_without_watermark: "true",
        export_moment_raw_quality: "true",
        bypass_screenshot_detection: "true",
        stealth_screenshot_capture: "true",
        anti_screenshot_notify: "false",
        allow_screenshot_saving: "true",
        locket_yearbook_story_sharing_encouraged: "true",
        rollcall_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_profile_button: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "true",
        rollcall_skip: "true",
        rollcall_tap_to_tag_enabled: "true",
        chat_translation_enabled: "true",
        audience_selection_enabled: "true",
        post_audience_selection_enabled: "true",
        private_moment_enabled: "true",
        private_moments_enabled: "true",
        friends_posting_enabled: "true",
        can_create_friends_posting: "true",
        history_activity_reply_enabled: "true",
        rollcall_comment_replies: "true",
        rollcall_live_activity_enabled: "true",
        rollcall_memories_streaks_enabled: "true",
        emoji_reaction_numeric_text_transition_enabled: "true"
    });


    // ============================================================
    // 6. WIDGET, THÔNG BÁO & GIAO DIỆN (JOURNAL / PROFILE)
    // ============================================================
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "10",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "true",
        always_show_widget_in_full_color: "true",
        app_icon_alternate_collection: JSON.stringify([
            "default", "gold", "dark", "halloween_2026", "lunar_new_year", "testflight"
        ]),
        widget_sync_token_reload_mode: "clearTokenNever",
        widget_frame_event: JSON.stringify({
            uid: "halloween_2026",
            url: "https://i.ibb.co/RTm5P1n9/kitty-1.png",
            // url: "https://i.ibb.co/4RFCb3Lg/anhtu4n-widget-a0bb037fb112.png",
            // url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png",
            // url: "https://i.ibb.co/JjLZ3cvD/khung-ins.png",
            // url: "https://ibb.co/gMcmrJSG",
            // url: "https://ibb.co/3yjNCKLv",
            // url: "https://ibb.co/KjNxYd6B",
            // url: "https://ibb.co/qLF37KsM",
            // url: "https://ibb.co/5xzmbf2w",
            // url: "https://ibb.co/qFF2dn9p",
            // url: "https://ibb.co/KjFwBDzP",
            // url: "https://ibb.co/cS1FS2gW",
            // url: "https://ibb.co/LhNz3TZQ",
            use_local_time_zone: true,
            placement: "below",
            start_at: "2024-01-01T00:00:00",
            end_at: "2099-11-30T23:59:59"
        }),
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: false,
            focus_animation: true,
            compact_header: true,
            friends_button: true,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: true, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        save_qr_profile_menu: "true",
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true",
        calendar_friend_birthdays: JSON.stringify({
            fetching: true,
            calendar_display: true,
            feature_popup: true,
            settings_visibility_toggle_enabled: true,
            fetch_ttl_seconds: 86400
        })
    });
    
    // ============================================================
    // 7. HỆ THỐNG, CACHE & STORAGE CDN
    // ============================================================
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "315360000",
        image_cache_max_size: "800000000",
        history_cache_age_days: "3650",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        cache_ttl_seconds: "0",
        client_cache_ttl_sec: "0",
        country_code: "US",
        region_code: "US",
        is_us_user: "true",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        debug_section_in_profile_menu: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true",
        preload_history_moments: "true",
        flag_20: "1660639567"
    });

    // ============================================================
    // 8. OVERLAY & CUSTOM CAPTIONS
    // ============================================================
    const vnDate = new Date(Date.now() + 7 * 3600 * 1000);
    const vnMonth = ("0" + (vnDate.getUTCMonth() + 1)).slice(-2);
    const vnDay = ("0" + vnDate.getUTCDate()).slice(-2);
    const vnMmdd = vnMonth + "-" + vnDay;

    const isInDateRange = (currentMmdd, ranges = []) => {
        if (!Array.isArray(ranges) || ranges.length === 0) return false;
        return ranges.some(([start, end]) => {
            if (!start || !end) return false;
            if (start > end) {
                return currentMmdd >= start || currentMmdd <= end;
            }
            return currentMmdd >= start && currentMmdd <= end;
        });
    };

    const holidayPool = [
        {
            ranges: [["01-01", "01-05"]],
            item: {"overlay_id":"caption:new_years_day_2027","source":"remote","caption":{"background":{"colors":["#1D2B64","#7F00FF","#E100FF"]},"icon":{"data":"💫","type":"emoji"},"max_lines":1,"text":"Xin chào 2027!","localized_text":{"en":"Xin chào 2027!","vn":"Xin chào 2027!"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["01-01", "01-10"]],
            item: {"overlay_id":"caption:new_years_day_2027_alternate","source":"remote","caption":{"background":{"colors":["#FF0055","#FF5E00","#FFD000"]},"max_lines":1,"text":"2027","text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["01-15", "02-20"]],
            item: {"overlay_id":"caption:tet_nguyen_dan_2027","source":"remote","caption":{"background":{"colors":["#9B0000","#E52D27","#F7971E"]},"icon":{"data":"🧧","type":"emoji"},"max_lines":1,"text":"Chúc Mừng Năm Mới","localized_text":{"en":"Happy Lunar New Year","vn":"Chúc Mừng Năm Mới"},"text_color":"#FFF3B0","type":"static_content"}}
        },
        {
            ranges: [["02-10", "02-16"]],
            item: {"overlay_id":"caption:valentine_2027","source":"remote","caption":{"background":{"colors":["#FF0844","#FF5E8E","#FFB199"]},"icon":{"data":"💖","type":"emoji"},"max_lines":1,"text":"Valentine Ấm Áp","localized_text":{"en":"Happy Valentine's Day","vn":"Valentine Ấm Áp"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["03-05", "03-10"]],
            item: {"overlay_id":"caption:quoc_te_phu_nu_8_3","source":"remote","caption":{"background":{"colors":["#8E2DE2","#DA22FF","#FF6CAB"]},"icon":{"data":"💐","type":"emoji"},"max_lines":1,"text":"Quốc Tế Phụ Nữ 8/3","localized_text":{"en":"Happy Women's Day","vn":"Quốc Tế Phụ Nữ 8/3"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["04-01", "04-15"]],
            item: {"overlay_id":"caption:gio_to_hung_vuong","source":"remote","caption":{"background":{"colors":["#5A0001","#A81C1C","#D4AF37"]},"icon":{"data":"👑","type":"emoji"},"max_lines":1,"text":"Giỗ Tổ Hùng Vương","localized_text":{"en":"Hung Kings Commemoration","vn":"Giỗ Tổ Hùng Vương"},"text_color":"#FFF8DC","type":"static_content"}}
        },
        {
            ranges: [["04-25", "05-03"]],
            item: {"overlay_id":"caption:giai_phong_mien_nam_30_4","source":"remote","caption":{"background":{"colors":["#D90429","#7209B7","#0077B6"]},"icon":{"data":"⭐","type":"emoji"},"max_lines":1,"text":"Mừng Ngày Giải Phóng 30/4","localized_text":{"en":"Reunification Day","vn":"Mừng Ngày Giải Phóng 30/4"},"text_color":"#FFE600","type":"static_content"}}
        },
        {
            ranges: [["04-28", "05-05"]],
            item: {"overlay_id":"caption:quoc_te_lao_dong_1_5","source":"remote","caption":{"background":{"colors":["#0F9B0F","#00B09B","#96C93D"]},"icon":{"data":"🌴","type":"emoji"},"max_lines":1,"text":"Quốc Tế Lao Động 1/5","localized_text":{"en":"International Workers' Day","vn":"Quốc Tế Lao Động 1/5"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["05-28", "06-05"]],
            item: {"overlay_id":"caption:quoc_te_thieu_nhi_1_6","source":"remote","caption":{"background":{"colors":["#FF6B6B","#FFD93D","#6BCB77"]},"icon":{"data":"🎈","type":"emoji"},"max_lines":1,"text":"Quốc Tế Thiếu Nhi 1/6","localized_text":{"en":"Children's Day","vn":"Quốc Tế Thiếu Nhi 1/6"},"text_color":"#2B193D","type":"static_content"}}
        },
        {
            ranges: [["06-01", "08-20"]],
            item: {"overlay_id":"caption:dieu_trieu_ngay_he","source":"remote","caption":{"background":{"colors":["#0072FF","#00C6FF","#F9D423"]},"icon":{"data":"☀️","type":"emoji"},"max_lines":1,"text":"Xin Chào Mùa Hè","localized_text":{"en":"Hello Summer","vn":"Xin Chào Mùa Hè"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["08-28", "09-05"]],
            item: {"overlay_id":"caption:quoc_khanh_2_9","source":"remote","caption":{"background":{"colors":["#800000","#DA251D","#FF4B2B"]},"icon":{"data":"🇻🇳","type":"emoji"},"max_lines":1,"text":"Mừng Quốc Khánh 2/9","localized_text":{"en":"Vietnam National Day","vn":"Mừng Quốc Khánh 2/9"},"text_color":"#FFFF00","type":"static_content"}}
        },
        {
            ranges: [["09-10", "09-30"]],
            item: {"overlay_id":"caption:trung_thu_2026","source":"remote","caption":{"background":{"colors":["#141E30","#3B2667","#BC78EC"]},"icon":{"data":"🥮","type":"emoji"},"max_lines":1,"text":"Tết Trung Thu","localized_text":{"en":"Mid-Autumn Festival","vn":"Tết Trung Thu"},"text_color":"#FFD700","type":"static_content"}}
        },
        {
            ranges: [["10-15", "10-23"]],
            item: {"overlay_id":"caption:phu_nu_viet_nam_20_10","source":"remote","caption":{"background":{"colors":["#C31432","#FF416C","#FF9A9E"]},"icon":{"data":"🌹","type":"emoji"},"max_lines":1,"text":"Phụ Nữ Việt Nam 20/10","localized_text":{"en":"Vietnamese Women's Day","vn":"Phụ Nữ Việt Nam 20/10"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["10-24", "11-02"]],
            item: {"overlay_id":"caption:halloween_2026","source":"remote","caption":{"background":{"colors":["#0F0502","#4A154B","#E65100"]},"icon":{"data":"https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png","source":"url","type":"image"},"max_lines":1,"text":"Halloween","localized_text":{"en":"Halloween","vn":"Halloween"},"text_color":"#FFD180","type":"static_content"}}
        },
        {
            ranges: [["11-15", "11-22"]],
            item: {"overlay_id":"caption:nha_giao_viet_nam_20_11","source":"remote","caption":{"background":{"colors":["#1A2980","#26D0CE"]},"icon":{"data":"🎓","type":"emoji"},"max_lines":1,"text":"Tri Ân Thầy Cô 20/11","localized_text":{"en":"Teacher's Day","vn":"Tri Ân Thầy Cô 20/11"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["09-01", "11-30"]],
            item: {"overlay_id":"caption:autumn_2026","source":"remote","caption":{"background":{"colors":["#B84A27","#E67E22","#F6D365"]},"icon":{"data":"🍂","type":"emoji"},"max_lines":1,"text":"Xin chào Mùa Thu","localized_text":{"en":"Xin chào Mùa Thu","vn":"Xin chào Mùa Thu"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["12-20", "12-23"]],
            item: {"overlay_id":"caption:christmas_eve_2026","source":"remote","caption":{"background":{"colors":["#0B4834","#1D976C","#93F9B9"]},"icon":{"data":"🕯️","type":"emoji"},"max_lines":1,"text":"Giáng sinh an lành","localized_text":{"en":"Giáng sinh an lành","vn":"Giáng sinh an lành"},"text_color":"#FFFFFF","type":"static_content"}}
        },
        {
            ranges: [["12-24", "12-26"]],
            item: {"overlay_id":"caption:christmas_day_2026","source":"remote","caption":{"background":{"colors":["#B31217","#E52D27","#1B5E20"]},"icon":{"data":"🎄","type":"emoji"},"max_lines":1,"text":"Giáng sinh an lành","localized_text":{"en":"Giáng sinh an lành","vn":"Giáng sinh an lành"},"text_color":"#FFF9C4","type":"static_content"}}
        },
        {
            ranges: [["12-29", "12-31"]],
            item: {"overlay_id":"caption:new_years_eve_2026","source":"remote","caption":{"background":{"colors":["#2C1E05","#B8860B","#F7E98E"]},"icon":{"data":"🥂","type":"emoji"},"max_lines":1,"text":"Xin chào 2027!","localized_text":{"en":"Xin chào 2027!","vn":"Xin chào 2027!"},"text_color":"#FFFDF0","type":"static_content"}}
        }
    ];

    const fallbackHolidayItem = {
        overlay_id: "caption:no_memory",
        source: "remote",
        caption: {
            background: {
                colors: ["#0F2027", "#203A43", "#2C5364"],
                image: {
                    data: "https://public.locketcamera.com/locket-public/overlays/forgotten_island/forgotten_island_bg.png",
                    source: "url",
                    type: "image"
                }
            },
            max_lines: 1,
            text: "NO MEMORY LEFT BEHIND",
            text_color: "#FFFFFFE6",
            type: "static_content"
        }
    };

    let activeHolidayItems = holidayPool
        .filter(entry => isInDateRange(vnMmdd, entry.ranges))
        .map(entry => entry.item);

    if (activeHolidayItems.length === 0) {
        activeHolidayItems = [fallbackHolidayItem];
    }

    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:link", source: "local", caption: { type: "link" } },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:quote", source: "local", caption: { type: "quote" } },
                    { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } },
                    { overlay_id: "caption:live", source: "local", caption: { type: "live" } }
                ]
            },
            {
                section: "Holiday Caption",
                items: activeHolidayItems
            },
            {
                section: "Decorative by Locket",
                items: [
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 20, daily_end_hour: 23, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", text_color: "#FFFFFFDB", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } }
                ]
            },
            {
                section: "Decorative by amin",
                items: [
                    { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#FF758C", "#FF9A9E", "#FECFEF"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling cute", text_color: "#4A0E2E", type: "static_content" } },
                    { overlay_id: "caption:wedding_time", source: "remote", caption: { background: { colors: ["#D4AF37", "#F3E5AB", "#FAD0C4"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Wedding Time", text_color: "#3E2723", type: "static_content" } },
                    { overlay_id: "caption:locket_time", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819", "#FFD200"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Locket Time", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cinema_time", source: "remote", caption: { background: { colors: ["#0F0C29", "#302B63", "#7B113A"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "Cinema Time", text_color: "#F8F9FA", type: "static_content" } },
                    { overlay_id: "caption:coffee_time", source: "remote", caption: { background: { colors: ["#2C1608", "#6F4E37", "#C19A6B"] }, icon: { data: "☕️", type: "emoji" }, max_lines: 1, text: "Coffee Time", text_color: "#FFF8E7", type: "static_content" } },
                    { overlay_id: "caption:chilling_time", source: "remote", caption: { background: { colors: ["#00B4DB", "#38EF7D", "#A8FF78"] }, icon: { data: "🌴", type: "emoji" }, max_lines: 1, text: "Chilling Time", text_color: "#062C22", type: "static_content" } },
                    { overlay_id: "caption:dating_time", source: "remote", caption: { background: { colors: ["#8E2DE2", "#FF416C", "#FF8E53"] }, icon: { data: "💕", type: "emoji" }, max_lines: 1, text: "Dating Time", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "GenZ",
                items: [
                    {"overlay_id":"caption:genz_chan_bo_nay_di","source":"remote","caption":{"background":{"colors":["#0F2027","#2C1E4A","#00B09B"]},"icon":{"data":"🔫","type":"emoji"},"max_lines":1,"text":"chán bố này đi","text_color":"#7CFFCB","type":"static_content"}},
                    {"overlay_id":"caption:genz_sao_sao_sao","source":"remote","caption":{"background":{"colors":["#FF416C","#FF9068","#FFE259"]},"icon":{"data":"🤪","type":"emoji"},"max_lines":1,"text":"sao sao sao","text_color":"#1F0A1D","type":"static_content"}},
                    {"overlay_id":"caption:genz_ngao_a","source":"remote","caption":{"background":{"colors":["#6A11CB","#2575FC","#00F5A0"]},"icon":{"data":"🤡","type":"emoji"},"max_lines":1,"text":"ngáo à","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_ngan","source":"remote","caption":{"background":{"colors":["#232526","#5C5470","#B9B4C7"]},"icon":{"data":"🫠","type":"emoji"},"max_lines":1,"text":"ngẫn","text_color":"#FAF0E6","type":"static_content"}},
                    {"overlay_id":"caption:genz_thich_thiiii","source":"remote","caption":{"background":{"colors":["#FF0844","#FF6B8B","#FFB199"]},"icon":{"data":"🥰","type":"emoji"},"max_lines":1,"text":"thích thíííí","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_tuat","source":"remote","caption":{"background":{"colors":["#134E5E","#38EF7D","#D4FC79"]},"icon":{"data":"🐶","type":"emoji"},"max_lines":1,"text":"tuất","text_color":"#072418","type":"static_content"}},
                    {"overlay_id":"caption:genz_ba_khi","source":"remote","caption":{"background":{"colors":["#090909","#4A0E0E","#B8860B"]},"icon":{"data":"👑","type":"emoji"},"max_lines":1,"text":"bá khí","text_color":"#FFE066","type":"static_content"}},
                    {"overlay_id":"caption:genz_ua_alo","source":"remote","caption":{"background":{"colors":["#4776E6","#8E54E9","#00D2FF"]},"icon":{"data":"🧏‍♀️","type":"emoji"},"max_lines":1,"text":"ủa, alo?","text_color":"#FFF700","type":"static_content"}},
                    {"overlay_id":"caption:genz_hao_han","source":"remote","caption":{"background":{"colors":["#8E0E00","#F12711","#F5AF19"]},"icon":{"data":"🔥","type":"emoji"},"max_lines":1,"text":"hảo hán","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_bien_ooooi","source":"remote","caption":{"background":{"colors":["#0575E6","#00F260","#4FACFE"]},"icon":{"data":"🌊","type":"emoji"},"max_lines":1,"text":"biển ơiiiiiiiii","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_tuong_love","source":"remote","caption":{"background":{"colors":["#FF4B91","#6C3483","#2C3E50"]},"icon":{"data":"🛵","type":"emoji"},"max_lines":1,"text":"tưởng love hóa ra là lốp","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_xinh_dep","source":"remote","caption":{"background":{"colors":["#F857A6","#FF5858","#FBD786"]},"icon":{"data":"✨","type":"emoji"},"max_lines":1,"text":"xinh đẹp tuyệt vời","text_color":"#3B0918","type":"static_content"}},
                    {"overlay_id":"caption:genz_ngoan_xinh_yeu","source":"remote","caption":{"background":{"colors":["#C06C84","#F67280","#F8B195"]},"icon":{"data":"🧸","type":"emoji"},"max_lines":1,"text":"ngoan xinh yêu của ai đây","text_color":"#FFFFFF","type":"static_content"}},
                    {"overlay_id":"caption:genz_tinh_hoa_hoi_tu","source":"remote","caption":{"background":{"colors":["#7F00FF","#E100FF","#FF9900"]},"icon":{"data":"🌟","type":"emoji"},"max_lines":1,"text":"tinh hoa hội tụ","text_color":"#FFFFFF","type":"static_content"}}
                ]
            }
        ])
    });

}
$done({ body: JSON.stringify(obj) });

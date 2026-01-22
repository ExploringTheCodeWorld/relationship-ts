import gulp from 'gulp';
import rename from 'gulp-rename';
import cht from 'gulp-cht';
import replace from 'gulp-replace';

// 简体转繁体（zh-HK）
gulp.task('localization', () => {
    return gulp.src([
        'dist/relationship.min.js',
        'dist/relationship.min.mjs',
        'dist/relationship-mode.min.js',
        'dist/relationship-mode.min.mjs',
    ]).pipe(cht())
        .pipe(replace('嶽', '岳'))
        .pipe(rename(function (path) {
            path.basename = path.basename.replace('.min', '.zh-HK.min');
        }))
        .pipe(gulp.dest('dist/lang/'))
});

gulp.task('default', gulp.series(['localization']));

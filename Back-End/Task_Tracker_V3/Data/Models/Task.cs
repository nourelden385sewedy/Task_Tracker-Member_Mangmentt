using System;
using System.Collections.Generic;

namespace Task_Tracker_V3.Data.Models;

public partial class Task
{
    public long Id { get; set; }

    public string TaskName { get; set; } = null!;

    public string? TaskDescription { get; set; }

    public long? AssignedToId { get; set; }

    public long? AssignedById { get; set; }

    public DateOnly? CreatedAt { get; set; }

    public DateTime TaskDeadline { get; set; }

    public string? GithubLink { get; set; }

    public long? GradeId { get; set; }

    public long? AdminAccountId { get; set; }

    public long StatusId { get; set; }

    public virtual Account? AdminAccount { get; set; }

    public virtual Status Status { get; set; } = null!;
}

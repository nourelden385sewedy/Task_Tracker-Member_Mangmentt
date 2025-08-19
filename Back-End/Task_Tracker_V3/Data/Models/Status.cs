using System;
using System.Collections.Generic;

namespace Task_Tracker_V3.Data.Models;

public partial class Status
{
    public long Id { get; set; }

    public string StatusName { get; set; } = null!;

    public string? BusinessEntity { get; set; }

    public int? OrderNo { get; set; }

    public virtual ICollection<Account> Accounts { get; set; } = new List<Account>();

    public virtual ICollection<Login> Logins { get; set; } = new List<Login>();

    public virtual ICollection<Models.Task> Tasks { get; set; } = new List<Models.Task>();
}
